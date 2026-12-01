import type {
  RsvpConfigResponse,
  RsvpStatus,
  RsvpSubmittedResponse,
} from "../../../shared/rsvp/constants";

import { isRecord, requestJson, type ApiResult } from "../../lib/http";

export type { ApiResult };

function parseConfig(data: unknown): RsvpConfigResponse | undefined {
  if (!isRecord(data)) return undefined;
  const { maxAttendees, rsvpOpen } = data;
  if (
    typeof maxAttendees !== "number" ||
    !Number.isInteger(maxAttendees) ||
    maxAttendees < 1 ||
    maxAttendees > 100
  ) {
    return undefined;
  }
  if (typeof rsvpOpen !== "boolean") return undefined;
  return { maxAttendees, rsvpOpen };
}

function parseSubmitted(data: unknown): RsvpSubmittedResponse | undefined {
  if (!isRecord(data)) return undefined;
  const { status, attendeeCount } = data;
  if (
    (status !== "attending" && status !== "declined") ||
    typeof attendeeCount !== "number"
  )
    return undefined;
  return { status, attendeeCount };
}

/** The /main and /single paths use public selectors, not invite codes. */
export function fetchRsvpConfig(
  mainLink = false,
  signal?: AbortSignal,
  singleLink = false,
): Promise<ApiResult<RsvpConfigResponse>> {
  return requestJson(
    "POST",
    "/api/rsvp/config",
    { ...(mainLink ? { mainLink: true } : {}), ...(singleLink ? { singleLink: true } : {}) },
    parseConfig,
    signal,
  );
}

export interface RsvpPayload {
  familyGroupName: string;
  phoneNumber: string;
  status: RsvpStatus;
  attendeeCount: number;
  /** Public route selector for /main; intentionally not an access-control secret. */
  mainLink?: boolean;
  /** Public route selector for /single. */
  singleLink?: boolean;
}

export function submitRsvp(
  payload: RsvpPayload,
): Promise<ApiResult<RsvpSubmittedResponse>> {
  const { mainLink, singleLink, ...rest } = payload;
  const body = { ...rest, ...(mainLink ? { mainLink: true } : {}), ...(singleLink ? { singleLink: true } : {}) };
  return requestJson("POST", "/api/rsvp", body, parseSubmitted);
}
