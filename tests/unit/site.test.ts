import { afterEach, describe, expect, it, vi } from "vitest";

import { absoluteUrl, getSiteUrl } from "../../src/lib/site";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("site URL", () => {
  it("normalises the configured origin", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://onusri.example/some/path/");
    expect(getSiteUrl()).toBe("https://onusri.example");
  });

  it("falls back for missing or invalid values", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_URL", "");
    expect(getSiteUrl()).toBe("http://localhost:3000");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not a url");
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });

  it("uses the Vercel deployment URL when no public URL is set", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_URL", "onusri-preview.vercel.app");
    expect(getSiteUrl()).toBe("https://onusri-preview.vercel.app");
  });

  it("builds absolute URLs", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://onusri.example");
    expect(absoluteUrl("/product/kundan-choker-set")).toBe(
      "https://onusri.example/product/kundan-choker-set",
    );
  });
});
