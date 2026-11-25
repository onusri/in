import { describe, expect, it } from "vitest";

import { isSignInFailure } from "../../src/features/accounts/lib/auth-result";

describe("isSignInFailure", () => {
  it("treats missing results as failure", () => {
    expect(isSignInFailure(undefined)).toBe(true);
    expect(isSignInFailure(null)).toBe(true);
  });

  it("treats an Auth.js error on a 200 response as failure", () => {
    expect(isSignInFailure({ ok: true, error: "CredentialsSignin" })).toBe(true);
  });

  it("treats a non-ok response as failure", () => {
    expect(isSignInFailure({ ok: false })).toBe(true);
  });

  it("accepts a successful result without an error", () => {
    expect(isSignInFailure({ ok: true, error: undefined })).toBe(false);
  });
});
