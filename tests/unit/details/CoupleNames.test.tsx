// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { DetailsSection } from "../../../src/features/details/DetailsSection";
import { I18nProvider } from "../../../src/i18n/I18nProvider";

afterEach(cleanup);

it("groups each full name around its own lineage connector", () => {
  const { container } = render(
    <I18nProvider>
      <DetailsSection />
    </I18nProvider>,
  );
  const groups = container.querySelectorAll(".details-name-group");
  expect(Array.from(groups, (group) => group.textContent?.trim())).toEqual([
    "Dayangku Izyan Naqiyah Binti Pengiran Haji Mohamad Jaludin",
    "Nik Adam Danish Bin Nik Joharris",
  ]);
  expect(groups[0]?.querySelectorAll("span")[2]?.textContent?.trim()).toBe(
    "Pengiran Haji Mohamad Jaludin",
  );
  expect(
    Array.from(
      groups,
      (group) => group.querySelectorAll("span")[1]?.textContent,
    ),
  ).toEqual(["Binti", "Bin"]);
  expect(screen.getByText("dengan pilihan hatinya")).toBeTruthy();
});
