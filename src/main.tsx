import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { CrashNotice } from "./components/CrashNotice";
import { ErrorBoundary } from "./components/ErrorBoundary";
import {
  isMainLinkPath,
  isSingleLinkPath,
  stripLegacyInviteFromUrl,
} from "./features/rsvp/route";
import { I18nProvider } from "./i18n/I18nProvider";
import "./styles/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

// Old printed links may still contain ?invite=; it no longer selects an RSVP limit.
stripLegacyInviteFromUrl(window.location, window.history);
const mainLink = isMainLinkPath(window.location.pathname);
const singleLink = isSingleLinkPath(window.location.pathname);

createRoot(root).render(
  <StrictMode>
    <I18nProvider>
      <ErrorBoundary fallback={<CrashNotice />}>
        <App mainLink={mainLink} singleLink={singleLink} />
      </ErrorBoundary>
    </I18nProvider>
  </StrictMode>,
);
