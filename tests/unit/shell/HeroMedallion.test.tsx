// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import medallionUrl from "../../../src/assets/motif/sanding-medallion.png";
import { Hero } from "../../../src/features/shell/Hero";
import { ShellDefs } from "../../../src/features/shell/ShellDefs";
import { I18nProvider } from "../../../src/i18n/I18nProvider";

afterEach(cleanup);

it("uses the supplied artwork in both corners with separate tassels", () => {
  const { container } = render(
    <I18nProvider>
      <ShellDefs />
      <Hero intro={false} headingRef={null} date="Date" />
    </I18nProvider>,
  );

  const image = container.querySelector("#sanding-medallion image");
  expect(image?.getAttribute("href")).toBe(medallionUrl);
  expect(image?.getAttribute("transform")).toBe("translate(200 0) scale(-1 1)");

  const corners = container.querySelectorAll(".hero-corner");
  expect(corners).toHaveLength(2);
  for (const corner of corners) {
    expect(corner.getAttribute("aria-hidden")).toBe("true");
    expect(
      corner.querySelector(".hero-medallion use")?.getAttribute("href"),
    ).toBe("#sanding-medallion");
    expect(corner.querySelector(".hero-tassel use")?.getAttribute("href")).toBe(
      "#sanding-tassel",
    );
  }
});
