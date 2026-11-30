import { rsvpRequestSchema } from "../../shared/rsvp/schemas.js";
import { jsonPostRoute } from "../../server/http/route.js";
import { ok } from "../../server/http/response.js";
import { requireRsvpIndexes } from "../../server/rsvp/index-guard.js";
import { createRsvpRepository } from "../../server/rsvp/repository.js";
import { submitRsvp } from "../../server/rsvp/service.js";
import { mirrorRsvp } from "../../server/sheets/mirror.js";

export default jsonPostRoute({
  schema: rsvpRequestSchema,
  rateLimit: { scope: "rsvp", limit: 10, windowSeconds: 600 },
  async handle(input, { db, now }) {
    await requireRsvpIndexes(db, now);
    const result = await submitRsvp(input, {
      repo: createRsvpRepository(db),
      now,
      afterInsert: (id, doc) => mirrorRsvp(db, id, doc),
    });
    return ok(result, 201);
  },
});
