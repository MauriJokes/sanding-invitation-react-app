import { useCallback, useEffect, useState } from "react";
import { MAX_ATTENDEES } from "../../../shared/rsvp/constants";
import { fetchRsvpConfig } from "./api";
import { clearInvite, storeInvite } from "./invite";

export type RsvpConfigState =
  | { status: "loading" }
  | { status: "error" }
  | {
      status: "ready";
      maxAttendees: number;
      rsvpOpen: boolean;
      /** A code-based invite only when the server accepted it; familyLink is tracked separately. */
      invite: string | undefined;
    };

/**
 * Asks the server which limit applies. Code-based links are still verified server-side; the public
 * family route selects the 10-pax mode without a code.
 */
export function useRsvpConfig(candidate: string | undefined, familyLink = false): {
  state: RsvpConfigState;
  /** `silent` keeps the current form on screen while the limit is refreshed. */
  reload: (options?: { silent?: boolean }) => void;
} {
  const [state, setState] = useState<RsvpConfigState>({ status: "loading" });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      const result = await fetchRsvpConfig(candidate, controller.signal, familyLink);
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setState({ status: "error" });
        return;
      }
      const internal = result.data.maxAttendees > MAX_ATTENDEES.external;
      if (candidate && !familyLink) {
        if (internal) storeInvite(candidate);
        else clearInvite();
      }
      setState({
        status: "ready",
        maxAttendees: result.data.maxAttendees,
        rsvpOpen: result.data.rsvpOpen,
        invite: internal && !familyLink ? candidate : undefined,
      });
    })();
    return () => controller.abort();
  }, [candidate, familyLink, nonce]);

  const reload = useCallback((options?: { silent?: boolean }) => {
    if (!options?.silent) setState({ status: "loading" });
    setNonce((n) => n + 1);
  }, []);

  return { state, reload };
}
