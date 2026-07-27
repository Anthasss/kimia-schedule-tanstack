import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { sksSettings } from '../db/schema';
import { eq } from 'drizzle-orm';

export default defineHandler(async ({ event }) => {
  const body = await event.req.json();
  const existing = await db.select().from(sksSettings).limit(1);
  if (existing.length) {
    const result = await db
      .update(sksSettings)
      .set(body)
      .where(eq(sksSettings.id, existing[0].id))
      .returning();
    return result[0];
  } else {
    const result = await db.insert(sksSettings).values(body).returning();
    return result[0];
  }
});
