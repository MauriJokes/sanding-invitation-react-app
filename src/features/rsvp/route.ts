interface UrlLocation {
  href: string;
}

interface UrlHistory {
  state: unknown;
  replaceState(data: unknown, unused: string, url?: string | URL | null): void;
}

export const isMainLinkPath = (pathname: string): boolean =>
  pathname === "/main" || pathname === "/main/";

export const isSingleLinkPath = (pathname: string): boolean =>
  pathname === "/single" || pathname === "/single/";

/** Removes the retired invite parameter from old links without using it to select an RSVP limit. */
export function stripLegacyInviteFromUrl(
  location: UrlLocation,
  history: UrlHistory,
): void {
  const url = new URL(location.href);
  if (!url.searchParams.has("invite")) return;
  url.searchParams.delete("invite");
  history.replaceState(
    history.state,
    "",
    `${url.pathname}${url.search}${url.hash}`,
  );
}
