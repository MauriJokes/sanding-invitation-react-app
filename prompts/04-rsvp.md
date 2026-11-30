# Milestone 3 — Public Sanding Family RSVP

Activate `rsvp-management`, `mongodb-data`, `vercel-serverless` and `quality-assurance`.

Implement the public, non-personalised family/group RSVP flow for the **Sanding celebration only**, as described in `docs/WEDDING_CONTENT.md` and the RSVP business rules.

Requirements:
- The website is exclusively for Sanding. Do not include other wedding events as RSVP options.
- No guest login, personalised invitation link, invitation code, or group lookup. The clean link is external; `/main` is an intentionally public selector for the 10-pax limit.
- One representative submits the family/group name and one total attendee count for Sanding.
- Do not collect separate attendance counts for multiple events.
- Enforce the attendee-count limit server-side from the selected link mode (`/main` = internal 10; otherwise external 2) and the RSVP deadline.
- Client: identify `/main` and call `POST /api/rsvp/config` to show the correct maximum. Ignore and strip the retired `invite` query parameter; do not persist or send it. Never send `guestType`; the server stores the selected guest type.
- Canonicalise the family/group name and enforce uniqueness in MongoDB.
- Insert only; do not support editing, updates, or public RSVP lookup/listing.
- Reject duplicate submissions without exposing the existing record.
- Handle retries and concurrent duplicate submissions safely.
- Mirror successful MongoDB records to Google Sheets asynchronously/idempotently.
- Make the form and confirmation explicitly state that the RSVP is for Sanding only.

Add tests for clean-link and `/main` limits, retired invite parameters, duplicate, concurrent, over-capacity and post-deadline submissions.
