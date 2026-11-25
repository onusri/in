export type SignInResultLike =
  | { ok: boolean; error?: string | null }
  | null
  | undefined;

/**
 * Auth.js returns HTTP 200 with an `error` field for bad credentials, so `ok`
 * alone is not enough to know that sign-in failed.
 */
export function isSignInFailure(result: SignInResultLike): boolean {
  return !result || !result.ok || Boolean(result.error);
}
