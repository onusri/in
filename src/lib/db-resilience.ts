import { Prisma } from "@prisma/client";
import { unstable_rethrow } from "next/navigation";

type CircuitState = {
  failures: number;
  openUntil: number;
};

const globalForDbCircuit = globalThis as unknown as {
  __onusriDbCircuit?: CircuitState;
};

const state: CircuitState =
  globalForDbCircuit.__onusriDbCircuit ?? { failures: 0, openUntil: 0 };
globalForDbCircuit.__onusriDbCircuit = state;

const FAILURES_BEFORE_OPEN = 2;
const OPEN_MS = 30_000;

const transientCodes = new Set(["P1001", "P1002", "P1008", "P1017", "P2024"]);

export function isTransientDbError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    return transientCodes.has(error.code);
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return /can't reach database server|timed out|connection/i.test(error.message);
  }

  return false;
}

export function isDatabaseDegraded(): boolean {
  return state.openUntil > Date.now();
}

function resetCircuit(): boolean {
  const wasOpen = state.openUntil > 0;
  state.failures = 0;
  state.openUntil = 0;
  return wasOpen;
}

function markFailure(label: string, error: unknown): void {
  const now = Date.now();
  if (state.openUntil > now) return;

  state.failures += 1;
  if (state.failures < FAILURES_BEFORE_OPEN) return;

  state.failures = 0;
  state.openUntil = now + OPEN_MS;
  logDbEvent("db_unavailable", label, error);
}

function markSuccess(label: string): void {
  if (resetCircuit()) logDbEvent("db_recovered", label);
}

export function markDatabaseHealthy(): void {
  markSuccess("health_probe");
}

export async function withDbRead<T>(
  label: string,
  task: () => Promise<T>,
  fallback: T,
): Promise<T> {
  if (isDatabaseDegraded()) return fallback;

  try {
    const value = await task();
    markSuccess(label);
    return value;
  } catch (error) {
    unstable_rethrow(error);

    if (!isTransientDbError(error)) throw error;

    markFailure(label, error);
    return fallback;
  }
}

function logDbEvent(event: "db_unavailable" | "db_recovered", label: string, error?: unknown): void {
  const payload = {
    event,
    label,
    code: error ? errorCode(error) : undefined,
    at: new Date().toISOString(),
  };

  if (process.env.NODE_ENV === "production") {
    console.error(payload);
  } else {
    console.warn(payload);
  }
}

function errorCode(error: unknown): string {
  if (error instanceof Prisma.PrismaClientKnownRequestError) return error.code;
  if (error instanceof Prisma.PrismaClientInitializationError) return "INIT";
  return "UNKNOWN";
}
