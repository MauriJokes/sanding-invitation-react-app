// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EVENT } from "../../shared/config/event";
import { App } from "../../src/App";
import { I18nProvider } from "../../src/i18n/I18nProvider";
import { strings } from "../../src/i18n/strings";
import { configReply, mockFetch } from "./rsvp/helpers";

const renderApp = (mainLink = false) =>
  render(
    <I18nProvider>
      <App mainLink={mainLink} />
    </I18nProvider>,
  );

beforeEach(() => {
  mockFetch((call) =>
    call.path === "/api/guestbook"
      ? {
          status: 200,
          json: { data: { entries: [], nextCursor: null }, error: null },
        }
      : configReply(2),
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.lang = "";
});

describe("App shell", () => {
  it("renders the couple, event title, venue and date in the venue timezone", async () => {
    renderApp();
    const names = screen.getByRole("heading", { level: 1 });
    expect(
      Array.from(
        names.querySelectorAll(":scope > span"),
        (span) => span.textContent,
      ),
    ).toEqual(["Izyan", "&", "Adam"]);
    expect(screen.getAllByText(EVENT.title).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("The Rizqun International Hotel").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Isnin, 28 Disember 2026/i).length,
    ).toBeGreaterThan(0);
    await screen.findByLabelText(strings.ms.familyLabel);
  });

  it("provides one main landmark, a skip link that targets it, and the RSVP section inside it", async () => {
    renderApp();
    const main = screen.getByRole("main");
    const skip = screen.getByRole("link", { name: "Langkau ke kandungan" });
    expect(skip.getAttribute("href")).toBe(`#${main.id}`);
    await screen.findByLabelText(strings.ms.familyLabel);
    const rsvp = screen.getByRole("region", { name: "RSVP" });
    expect(main.contains(rsvp)).toBe(true);
    expect(rsvp.id).toBe("rsvp");
  });

  it("starts in Malay and switches the whole page to English and back", async () => {
    renderApp();
    await screen.findByLabelText(strings.ms.familyLabel);
    expect(document.documentElement.lang).toBe("ms");

    const toEnglish = screen.getByRole("button", {
      name: "Switch language to English",
    });
    expect(toEnglish.getAttribute("lang")).toBe("en");
    fireEvent.click(toEnglish);
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("link", { name: "Skip to content" })).toBeTruthy();
    expect(
      screen.getAllByText(/Monday, 28 December 2026/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getByLabelText(strings.en.familyLabel)).toBeTruthy();

    const toMalay = screen.getByRole("button", {
      name: "Tukar bahasa ke Bahasa Melayu",
    });
    expect(toMalay.getAttribute("lang")).toBe("ms");
    fireEvent.click(toMalay);
    expect(document.documentElement.lang).toBe("ms");
  });

  it("keeps what the guest typed when the language changes", async () => {
    renderApp();
    const input = await screen.findByLabelText<HTMLInputElement>(
      strings.ms.familyLabel,
    );
    fireEvent.change(input, { target: { value: "The Ahmad Family" } });
    fireEvent.click(
      screen.getByRole("button", { name: "Switch language to English" }),
    );
    expect(
      screen.getByLabelText<HTMLInputElement>(strings.en.familyLabel).value,
    ).toBe("The Ahmad Family");
  });
});
