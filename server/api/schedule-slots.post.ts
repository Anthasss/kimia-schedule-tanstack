import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { scheduleSlots } from '../db/schema';

export default defineHandler(async ({ event }) => {
  const body = await event.req.json();
  const id = crypto.randomUUID();
  const result = await db.insert(scheduleSlots).values({ id, ...body }).returning();
  return result[0];
});
