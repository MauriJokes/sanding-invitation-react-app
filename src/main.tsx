import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { CrashNotice } from "./components/CrashNotice";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { isMainLinkPath, resolveInvite } from "./features/rsvp/invite";
import { I18nProvider } from "./i18n/I18nProvider";
import "./styles/index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

// Must run exactly once, before rendering: it removes ?invite= from the address bar.
const invite = resolveInvite(window.location, window.history);
const mainLink = isMainLinkPath(window.location.pathname);

createRoot(root).render(
  <StrictMode>
    <I18nProvider>
      <ErrorBoundary fallback={<CrashNotice />}>
        <App invite={invite} mainLink={mainLink} />
      </ErrorBoundary>
    </I18nProvider>
  </StrictMode>,
);
