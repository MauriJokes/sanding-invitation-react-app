import { useCallback, useEffect, useState } from "react";
import { fetchRsvpConfig } from "./api";

export type RsvpConfigState =
  | { status: "loading" }
  | { status: "error" }
  | {
      status: "ready";
      maxAttendees: number;
      rsvpOpen: boolean;
    };

/**
 * Asks the server which limit applies for the public route selector.
 */
export function useRsvpConfig(mainLink = false, singleLink = false): {
  state: RsvpConfigState;
  /** `silent` keeps the current form on screen while the limit is refreshed. */
  reload: (options?: { silent?: boolean }) => void;
} {
  const [state, setState] = useState<RsvpConfigState>({ status: "loading" });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      const result = await fetchRsvpConfig(mainLink, controller.signal, singleLink);
      if (controller.signal.aborted) return;
      if (!result.ok) {
        setState({ status: "error" });
        return;
      }
      setState({
        status: "ready",
        maxAttendees: result.data.maxAttendees,
        rsvpOpen: result.data.rsvpOpen,
      });
    })();
    return () => controller.abort();
  }, [mainLink, singleLink, nonce]);

  const reload = useCallback((options?: { silent?: boolean }) => {
    if (!options?.silent) setState({ status: "loading" });
    setNonce((n) => n + 1);
  }, []);

  return { state, reload };
}
