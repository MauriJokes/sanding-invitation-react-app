# Confirmed RSVP Decisions

- Public, non-personalised website.
- Website scope: **Sanding celebration only**.
- One RSVP per family/group for Sanding.
- One representative enters one total attendee count.
- The clean URL uses the 2-pax limit. The public `/main` path uses the 10-pax limit.
- Attendee limit per RSVP: `/main` (internal) = 10 pax; clean link (external) = 2 pax.
- The server derives `guestType` from the public `mainLink` selector; `/main` is not access control. The client never sends `guestType`.
- Legacy `?invite=` parameters are stripped from the browser address bar and have no effect; there is no invite-code storage or configuration.
- The selected `guestType` is stored on the RSVP for reporting.
- No per-event attendance selection or counts.
- `attending` is 1 to the maximum for the verified guest type; `declined` is 0.
- RSVP deadline: placeholder 2026-12-20 23:59 `Asia/Brunei`, pending owner confirmation.
- No public RSVP edits or replacement submissions.
- Duplicate canonical family/group submissions are rejected.
- MongoDB is the source of truth; Google Sheets is a downstream write-through mirror.

Duplicate detection is based on a canonicalised family/group name. Since the website does not identify visitors, differently worded names for the same family cannot be perfectly matched without an additional identifier. The form should instruct families to use a consistent family/group name.

The owner-approved `/main` path makes the 10-pax limit public to anyone who knows the path; the corresponding API selector is also publicly reproducible.
