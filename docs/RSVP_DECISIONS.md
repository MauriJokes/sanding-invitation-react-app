# Confirmed RSVP Decisions

- Public, non-personalised website.
- Website scope: **Sanding celebration only**.
- One RSVP per family/group for Sanding.
- One representative enters one total attendee count.
- The clean URL uses the 2-pax limit. The established shared-invite URL `?invite=<code>` and the public `/family` path use the 10-pax limit.
- Attendee limit per RSVP: valid invite or `/family` (internal) = 10 pax; otherwise (external) = 2 pax.
- The server verifies invite codes (constant-time comparison) and derives `guestType`; `/family` is an intentional public selector, not access control. The client never sends `guestType`.
- The client reads `invite`, stores it in `localStorage` (internal guests only), removes it from the address bar and reuses it on later visits. A stored value the server rejects is cleared.
- The derived `guestType` is stored on the RSVP for reporting; the invite code itself is never stored or mirrored.
- No per-event attendance selection or counts.
- `attending` is 1 to the maximum for the verified guest type; `declined` is 0.
- RSVP deadline: placeholder 2026-12-20 23:59 `Asia/Brunei`, pending owner confirmation.
- No public RSVP edits or replacement submissions.
- Duplicate canonical family/group submissions are rejected.
- MongoDB is the source of truth; Google Sheets is a downstream write-through mirror.

Duplicate detection is based on a canonicalised family/group name. Since the website does not identify visitors, differently worded names for the same family cannot be perfectly matched without an additional identifier. The form should instruct families to use a consistent family/group name.

The shared invite code is a soft control, not authentication. The owner-approved `/family` path makes the 10-pax limit public to anyone who knows the path; the corresponding API selector is also publicly reproducible. Rotating `INTERNAL_INVITE_CODE` invalidates code-based links but does not disable `/family`. `localStorage` remains only for code-based links.
