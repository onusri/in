import { describe, expect, it } from "vitest";

import {
  guestTokenMatches,
  hashGuestAccessToken,
  issueGuestAccessToken,
} from "../../src/features/support/support-token";

describe("guest support tokens", () => {
  it("hashes tokens deterministically to a 64-character digest", () => {
    const hash = hashGuestAccessToken("a-guest-token-value");
    expect(hash).toBe(hashGuestAccessToken("a-guest-token-value"));
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it("issues unique high-entropy tokens", () => {
    const first = issueGuestAccessToken();
    const second = issueGuestAccessToken();
    expect(first.token.length).toBeGreaterThanOrEqual(20);
    expect(first.token).not.toBe(second.token);
    expect(first.hash).not.toBe(second.hash);
  });

  it("matches only the correct token", () => {
    const { token, hash } = issueGuestAccessToken();
    expect(guestTokenMatches(token, hash)).toBe(true);
    expect(guestTokenMatches("wrong-token", hash)).toBe(false);
    expect(guestTokenMatches(token, null)).toBe(false);
  });
});
