"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";

import { cn } from "@/lib/cn";
import {
  emptyToastState,
  TOAST_DEFAULT_DURATION_MS,
  toastReducer,
  type ToastInput,
  type ToastItem,
  type ToastVariant,
} from "@/lib/toast";

import { Button } from "./button";

type ToastContextValue = {
  /** Show a toast; returns its id for manual dismissal. */
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

let toastCounter = 0;

type TimerRecord = { remainingMs: number; startedAt: number; timerId?: ReturnType<typeof setTimeout> };

/**
 * Sitewide toast host (`D-140`). Mount once in the root layout; call
 * `useToast().toast(...)` anywhere below it. Rendered toasts are plain,
 * non-modal status messages — they never take focus and never block the page.
 * NOT wired into any action yet; integration points land on explicit request.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(toastReducer, emptyToastState);
  const timers = useRef(new Map<string, TimerRecord>());

  const clearTimer = useCallback((id: string) => {
    const record = timers.current.get(id);
    if (record?.timerId) clearTimeout(record.timerId);
    timers.current.delete(id);
  }, []);

  const schedule = useCallback(
    (id: string, delayMs: number) => {
      clearTimer(id);
      if (delayMs <= 0) return;
      const timerId = setTimeout(() => {
        timers.current.delete(id);
        dispatch({ type: "expire", id });
      }, delayMs);
      timers.current.set(id, { remainingMs: delayMs, startedAt: Date.now(), timerId });
    },
    [clearTimer],
  );

  const dismiss = useCallback(
    (id: string) => {
      clearTimer(id);
      dispatch({ type: "dismiss", id });
    },
    [clearTimer],
  );

  const toast = useCallback(
    (input: ToastInput) => {
      toastCounter += 1;
      const item: ToastItem = {
        id: `toast-${toastCounter}`,
        title: input.title,
        description: input.description,
        variant: input.variant ?? "success",
        action: input.action,
        durationMs: input.durationMs ?? TOAST_DEFAULT_DURATION_MS,
      };
      dispatch({ type: "push", toast: item });
      schedule(item.id, item.durationMs);
      return item.id;
    },
    [schedule],
  );

  function pause(id: string) {
    const record = timers.current.get(id);
    if (!record?.timerId) return;
    clearTimeout(record.timerId);
    timers.current.set(id, {
      remainingMs: Math.max(record.remainingMs - (Date.now() - record.startedAt), 0),
      startedAt: Date.now(),
    });
  }

  function resume(id: string, durationMs: number) {
    const record = timers.current.get(id);
    if (!record || record.timerId || durationMs <= 0) return;
    const timerId = setTimeout(() => {
      timers.current.delete(id);
      dispatch({ type: "expire", id });
    }, record.remainingMs);
    timers.current.set(id, { remainingMs: record.remainingMs, startedAt: Date.now(), timerId });
  }

  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const record of pending.values()) {
        if (record.timerId) clearTimeout(record.timerId);
      }
      pending.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <ToastViewport toasts={state.toasts} onDismiss={dismiss} onPause={pause} onResume={resume} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}

const variantIcon: Record<ToastVariant, typeof CheckCircle2> = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

const variantIconClass: Record<ToastVariant, string> = {
  success: "text-success",
  info: "text-accent",
  error: "text-danger",
};

function ToastViewport({
  toasts,
  onDismiss,
  onPause,
  onResume,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  onPause: (id: string) => void;
  onResume: (id: string, durationMs: number) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 sm:bottom-8"
    >
      <div className="flex w-full max-w-sm flex-col gap-2">
        {toasts.map((item) => (
          <ToastCard
            key={item.id}
            item={item}
            onDismiss={() => onDismiss(item.id)}
            onPause={() => onPause(item.id)}
            onResume={() => onResume(item.id, item.durationMs)}
          />
        ))}
      </div>
    </div>
  );
}

function ToastCard({
  item,
  onDismiss,
  onPause,
  onResume,
}: {
  item: ToastItem;
  onDismiss: () => void;
  onPause: () => void;
  onResume: () => void;
}) {
  const Icon = variantIcon[item.variant];
  const [actionDone, setActionDone] = useState(false);

  return (
    <div
      role={item.variant === "error" ? "alert" : "status"}
      onMouseEnter={onPause}
      onMouseLeave={onResume}
      onFocus={onPause}
      onBlur={onResume}
      className="motion-safe:animate-toast-in group pointer-events-auto relative overflow-hidden rounded-md border border-border bg-surface shadow-md"
    >
      <div className="flex items-start gap-3 p-4 pr-2">
        <Icon aria-hidden="true" className={cn("mt-0.5 size-5 shrink-0", variantIconClass[item.variant])} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-ink">{item.title}</p>
          {item.description ? <p className="mt-0.5 text-sm text-muted">{item.description}</p> : null}
          {item.action && !actionDone ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              fullWidth
              className="mt-2"
              onClick={() => {
                setActionDone(true);
                item.action?.onClick();
              }}
            >
              {item.action.label}
            </Button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      {item.durationMs > 0 ? (
        <div
          aria-hidden="true"
          style={{ animationDuration: `${item.durationMs}ms` }}
          className="motion-safe:animate-toast-progress hidden h-0.5 origin-left bg-brass-soft group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-safe:block"
        />
      ) : null}
    </div>
  );
}
