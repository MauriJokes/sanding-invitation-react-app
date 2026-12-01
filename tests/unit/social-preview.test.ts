// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { URL as NodeURL } from "node:url";
import { describe, expect, it } from "vitest";
import { linkHtml, mainLinkHtml } from "../../scripts/social-preview";
import vercelConfig from "../../vercel.json";

const html = readFileSync(
  new NodeURL("../../index.html", import.meta.url),
  "utf8",
);
const origin = "https://sanding-izyan-adam.vercel.app";

function metadata(page: string, property: string): string | null {
  return (
    new DOMParser()
      .parseFromString(page, "text/html")
      .querySelector(`meta[property="${property}"]`)
      ?.getAttribute("content") ?? null
  );
}

describe("social previews", () => {
  it("provides complete, crawler-readable metadata for both RSVP links", () => {
    const main = mainLinkHtml(html);
    const single = linkHtml(html, "single");
    expect(metadata(html, "og:url")).toBe(`${origin}/`);
    expect(metadata(main, "og:url")).toBe(`${origin}/main`);
    expect(metadata(single, "og:url")).toBe(`${origin}/single`);
    for (const page of [html, main, single]) {
      expect(metadata(page, "og:type")).toBe("website");
      expect(metadata(page, "og:title")).toBe("Walimatul Urus Izyan & Adam");
      expect(metadata(page, "og:description")).toBe(
        "Tekan pautan untuk lihat jemputan",
      );
      expect(metadata(page, "og:image")).toBe(
        `${origin}/og-jemputan-majlis-centered.jpg`,
      );
      expect(metadata(page, "og:image:type")).toBe("image/jpeg");
      expect(metadata(page, "og:image:width")).toBe("1200");
      expect(metadata(page, "og:image:height")).toBe("630");
      expect(metadata(page, "og:image:alt")).toBeTruthy();
      expect(page).toContain(
        'name="twitter:card" content="summary_large_image"',
      );
    }
    expect(main.replace(`${origin}/main`, `${origin}/`)).toBe(html);
  });

  it("fails the build if the root URL is missing or duplicated", () => {
    expect(() => mainLinkHtml("<html></html>")).toThrow();
    expect(() => mainLinkHtml(html + html)).toThrow();
  });

  it("routes both main paths to the generated HTML", () => {
    expect(vercelConfig.rewrites).toContainEqual({
      source: "/main",
      destination: "/main/index.html",
    });
    expect(vercelConfig.rewrites).toContainEqual({
      source: "/main/",
      destination: "/main/index.html",
    });
    for (const source of ["/single", "/single/"]) {
      expect(vercelConfig.rewrites).toContainEqual({ source, destination: "/single/index.html" });
    }
  });

  it("ships a JPEG invitation preview", () => {
    const image = readFileSync(
      new NodeURL(
        "../../public/og-jemputan-majlis-centered.jpg",
        import.meta.url,
      ),
    );
    expect(image.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    expect(image.length).toBeLessThan(1_000_000);
  });
});
