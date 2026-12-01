# Acceptance Criteria and Definition of Done

## 1. Build and engineering checks

- [ ] Production build succeeds.
- [ ] TypeScript type-check succeeds.
- [ ] Lint succeeds.
- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] Critical Playwright journeys pass.
- [ ] No secrets are present in client bundles or repository history.
- [ ] No browser module imports server-only code.

## 2. Invitation

- [ ] Landing page renders on mobile and desktop.
- [ ] Invitation reveal works with keyboard and touch.
- [ ] Essential information is accessible without sound.
- [ ] Reduced-motion preference is respected.
- [ ] Approved copy and assets are used.

## 3. RSVP

- [ ] `/single` allows up to 1 attendee and stores `external`; the clean link allows up to 2 and `/main` up to 10.
- [ ] A legacy `?invite=` parameter never grants the 10-pax limit and is removed from the address bar.
- [ ] The server rejects over-limit counts for the selected public link mode, regardless of UI state; `/main` intentionally makes the 10-pax mode public.
- [ ] The selected `guestType` is stored with the RSVP and appears in the Google Sheet.

- [ ] A Brunei (+673, the default) or Malaysian (+60) phone number is required, chosen with a flag dropdown, stored in E.164 form, appears in the `Family RSVP` sheet and is never returned by any API.
- [ ] A missing, lettered, impossible or non-Brunei/non-Malaysian phone number is rejected in the browser and by the server.
- [ ] `attending` requires 1 to the maximum for the selected link mode; `declined` requires 0.
- [ ] Declined responses are stored explicitly.
- [ ] A duplicate canonical family/group is rejected with a neutral message and the original is unchanged.
- [ ] There is no public edit/update route and no RSVP list or lookup.
- [ ] A closed RSVP deadline is enforced server-side.
- [ ] Concurrent/retried submissions do not create duplicates or corrupt data.
- [ ] RSVP is rate-limited.

## 4. Guestbook

- [ ] Wishes are shown in a slider (no list); older wishes load as the guest nears the end.
- [ ] Postcards keep a consistent responsive height; long wishes and overflowing sender details are scrollable using touch and keyboard.
- [ ] Auto-play pauses while focus is within the slider, including after touch interaction with postcard content.
- [ ] `#IZaboutDAMtime` appears below the wishes cards.
- [ ] Auto-play pauses on hover, drag, a hidden tab, an off-screen slider and an open pop-up. It continues with reduced motion but changes slides without a transition; there is no Play/Pause control.
- [ ] The pop-up traps focus, closes with Escape, the close button and a click outside, and returns focus to its button.
- [ ] A valid named message is stored and immediately visible.
- [ ] The name is required, in the browser and in the API; a blank name is rejected and nothing is stored.
- [ ] A message sent privately (box ticked) is stored and mirrored with its name but never returned by the public API.
- [ ] Message length limits are enforced.
- [ ] Rate limiting works.
- [ ] User content is rendered as plain text.
- [ ] Public API returns bounded `displayName`, `message`, `createdAt` of public entries only.
- [ ] Empty and error states are usable.

## 5. Google Sheets

- [ ] Service-account access is limited to the intended spreadsheet.
- [ ] Successful MongoDB writes do not depend on Sheets availability.
- [ ] Each RSVP and guestbook entry appears once in `Family RSVP` / `Guestbook`.
- [ ] Values starting with `=`, `+`, `-` or `@` are not interpreted as formulas.
- [ ] A failed append leaves `sheetStatus: "pending"`.
- [ ] `scripts/backfill-sheets.ts` appends pending rows, skips existing IDs and is idempotent.
- [ ] No secrets or IP data appear in the sheet.

## 6. Experience and accessibility

- [ ] Layout works at common mobile, tablet and desktop widths.
- [ ] Navigation and forms are keyboard-operable.
- [ ] Focus states are visible.
- [ ] Form errors are understandable and associated with inputs.
- [ ] Contrast is adequate.
- [ ] Reduced motion is respected.
- [ ] Audio never starts on page load; it starts only from the guest pressing Buka or the music button, and the music button always stops it.
- [ ] Audio failure does not block the site.

## 7. Deployment

- [ ] Production environment variables are configured.
- [ ] MongoDB Atlas access is configured.
- [ ] `npm run db:indexes` has been run on every database that takes RSVPs. (If it was missed, the API refuses RSVPs with 503 instead of accepting duplicates: confirm `POST /api/rsvp/config` returns 200 on production before sharing the link.)
- [ ] Google API integration is configured and a test append succeeds.
- [ ] Rate-limit TTL index exists in production.
- [ ] No cron jobs are configured.
- [ ] Production deployment succeeds.
- [ ] A production smoke test is completed.
- [ ] Operational recovery steps are documented.

## 8. Completion report

At the end of each milestone, report:
1. What changed.
2. Files created or modified.
3. Tests/checks executed and their results.
4. Known limitations.
5. Decisions still requiring owner input.

Do not claim completion for checks that were not actually run.
