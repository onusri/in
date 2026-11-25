"use client";

import { useCallback, useEffect, useState } from "react";

import { requestOtpAction, type RequestOtpActionState } from "../otp-actions";
import { INVALID_IDENTIFIER_MESSAGE } from "../lib/identifier";

const RESEND_SECONDS = 30;

type Status = "idle" | "sending" | "sent" | "error";

export function useOtpRequest() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const send = useCallback(async (identifier: string) => {
    setStatus("sending");
    setError(null);

    const result = await requestOtpAction(identifier);

    if (!result.ok) {
      setStatus("error");
      setError(messageFor(result));
      if (result.retryAfterSeconds) setCooldown(result.retryAfterSeconds);
      return false;
    }

    setStatus("sent");
    setCooldown(RESEND_SECONDS);
    return true;
  }, []);

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
    setCooldown(0);
  }, []);

  return {
    status,
    error,
    cooldown,
    send,
    reset,
    isSending: status === "sending",
  };
}

function messageFor(result: Extract<RequestOtpActionState, { ok: false }>): string {
  switch (result.error) {
    case "INVALID_IDENTIFIER":
      return INVALID_IDENTIFIER_MESSAGE;
    case "COOLDOWN":
      return `Wait ${result.retryAfterSeconds ?? RESEND_SECONDS} seconds before requesting another code.`;
    case "RATE_LIMITED":
      return "Too many code requests. Please try again in 15 minutes.";
    case "UNAVAILABLE":
      return "Code delivery isn't available right now. Please try again later.";
    default:
      return "We couldn't send a code. Please try again.";
  }
}
