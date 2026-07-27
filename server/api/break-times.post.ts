import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { breakTimes } from '../db/schema';

export default defineHandler(async ({ event }) => {
  const body = await event.req.json();
  const id = crypto.randomUUID();
  const result = await db.insert(breakTimes).values({ id, ...body }).returning();
  return result[0];
});
