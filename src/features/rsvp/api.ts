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

/** Invite codes travel in the body, never in a URL; /family uses its public selector instead. */
export function fetchRsvpConfig(
  invite: string | undefined,
  signal?: AbortSignal,
  familyLink = false,
): Promise<ApiResult<RsvpConfigResponse>> {
  return requestJson(
    "POST",
    "/api/rsvp/config",
    familyLink ? { familyLink: true } : invite ? { invite } : {},
    parseConfig,
    signal,
  );
}

export interface RsvpPayload {
  familyGroupName: string;
  phoneNumber: string;
  status: RsvpStatus;
  attendeeCount: number;
  /** Only set when the server has already confirmed it. The client never sends a guest type or a limit. */
  invite: string | undefined;
  /** Public route selector for /family; intentionally not an access-control secret. */
  familyLink?: boolean;
}

export function submitRsvp(
  payload: RsvpPayload,
): Promise<ApiResult<RsvpSubmittedResponse>> {
  const { invite, familyLink, ...rest } = payload;
  const body = familyLink
    ? { ...rest, familyLink: true }
    : invite
      ? { ...rest, invite }
      : rest;
  return requestJson(
    "POST",
    "/api/rsvp",
    body,
    parseSubmitted,
  );
}
