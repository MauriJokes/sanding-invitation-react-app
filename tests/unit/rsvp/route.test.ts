import { describe, expect, it } from "vitest";
import {
  isMainLinkPath,
  isSingleLinkPath,
  stripLegacyInviteFromUrl,
} from "../../../src/features/rsvp/route";

function browser(href: string) {
  const replaced: string[] = [];
  return {
    location: { href },
    history: {
      state: { keep: true },
      replaceState: (
        _state: unknown,
        _title: string,
        url?: string | URL | null,
      ) => replaced.push(String(url)),
    },
    replaced,
  };
}

describe("stripLegacyInviteFromUrl", () => {
  it("removes the retired invite parameter while keeping other parameters and the hash", () => {
    const b = browser(
      "https://site.test/main?utm=1&invite=old-secret&x=2#rsvp",
    );
    stripLegacyInviteFromUrl(b.location, b.history);
    expect(b.replaced).toEqual(["/main?utm=1&x=2#rsvp"]);
    expect(b.replaced[0]).not.toContain("old-secret");
  });

  describe("isSingleLinkPath", () => {
    it.each(["/single", "/single/"])("recognises %s", (pathname) => {
      expect(isSingleLinkPath(pathname)).toBe(true);
    });
    it.each(["/", "/main", "/single/extra", "/Single"])("does not recognise %s", (pathname) => {
      expect(isSingleLinkPath(pathname)).toBe(false);
    });
  });

  it("does not alter the address bar when there is no legacy invite", () => {
    const b = browser("https://site.test/main?utm=1");
    stripLegacyInviteFromUrl(b.location, b.history);
    expect(b.replaced).toEqual([]);
  });
});

describe("isMainLinkPath", () => {
  it.each(["/main", "/main/"])("recognises %s", (pathname) => {
    expect(isMainLinkPath(pathname)).toBe(true);
  });

  it.each(["/", "/main/extra", "/Main"])(
    "does not recognise %s",
    (pathname) => {
      expect(isMainLinkPath(pathname)).toBe(false);
    },
  );
});
