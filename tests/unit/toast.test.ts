import { describe, expect, it } from "vitest";

import {
  emptyToastState,
  toastReducer,
  type ToastItem,
} from "../../src/lib/toast";

function item(id: string, title = id): ToastItem {
  return { id, title, variant: "success", durationMs: 4500 };
}

describe("toast queue", () => {
  it("starts empty", () => {
    expect(emptyToastState).toEqual({ toasts: [] });
  });

  it("prepends newest first", () => {
    const state = toastReducer(emptyToastState, { type: "push", toast: item("a") });
    const next = toastReducer(state, { type: "push", toast: item("b") });
    expect(next.toasts.map((toast) => toast.id)).toEqual(["b", "a"]);
  });

  it("caps visible toasts, dropping the oldest", () => {
    let state = emptyToastState;
    for (const id of ["a", "b", "c", "d", "e"]) {
      state = toastReducer(state, { type: "push", toast: item(id) });
    }
    expect(state.toasts.map((toast) => toast.id)).toEqual(["e", "d", "c"]);
  });

  it("dismisses one toast", () => {
    let state = toastReducer(emptyToastState, { type: "push", toast: item("a") });
    state = toastReducer(state, { type: "push", toast: item("b") });
    state = toastReducer(state, { type: "dismiss", id: "b" });
    expect(state.toasts.map((toast) => toast.id)).toEqual(["a"]);
  });

  it("expires one toast", () => {
    let state = toastReducer(emptyToastState, { type: "push", toast: item("a") });
    state = toastReducer(state, { type: "expire", id: "a" });
    expect(state.toasts).toEqual([]);
  });

  it("ignores unknown ids", () => {
    const state = toastReducer(emptyToastState, { type: "push", toast: item("a") });
    expect(toastReducer(state, { type: "dismiss", id: "nope" })).toEqual(state);
  });

  it("dismisses all", () => {
    let state = toastReducer(emptyToastState, { type: "push", toast: item("a") });
    state = toastReducer(state, { type: "push", toast: item("b") });
    expect(toastReducer(state, { type: "dismissAll" })).toEqual({ toasts: [] });
  });
});
