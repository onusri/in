/**
 * Toast queue state (`D-140`). Pure reducer + types so the queue discipline is
 * unit-testable; rendering and timers live in `components/ui/toast.tsx`.
 *
 * Rules: newest first (screen readers meet the latest announcement first),
 * capped at `TOAST_MAX_VISIBLE` (extras are dropped, never piled), explicit
 * dismiss/expire. No auto-focus, no modal behaviour — toasts must never trap
 * or steal the customer's attention from what they were exploring.
 */

export type ToastVariant = "success" | "info" | "error";

export type ToastAction = {
  label: string;
  onClick: () => void;
};

export type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  action?: ToastAction;
  /** Auto-dismiss delay. `0` disables auto-dismiss (stays until closed). */
  durationMs?: number;
};

export type ToastItem = {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  action?: ToastAction;
  durationMs: number;
};

export const TOAST_DEFAULT_DURATION_MS = 4500;
export const TOAST_MAX_VISIBLE = 3;

type ToastState = { toasts: ToastItem[] };

export type ToastQueueAction =
  | { type: "push"; toast: ToastItem }
  | { type: "dismiss"; id: string }
  | { type: "expire"; id: string }
  | { type: "dismissAll" };

export function toastReducer(state: ToastState, action: ToastQueueAction): ToastState {
  switch (action.type) {
    case "push":
      return { toasts: [action.toast, ...state.toasts].slice(0, TOAST_MAX_VISIBLE) };
    case "dismiss":
    case "expire":
      return { toasts: state.toasts.filter((toast) => toast.id !== action.id) };
    case "dismissAll":
      return { toasts: [] };
  }
}

export const emptyToastState: ToastState = { toasts: [] };
