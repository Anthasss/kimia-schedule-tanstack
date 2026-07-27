import { defineHandler, getRouterParam } from 'nitro';
import { db } from '../../db/index';
import { scheduleSlots } from '../../db/schema';
import { eq } from 'drizzle-orm';

export default defineHandler(async ({ event }) => {
  const id = getRouterParam(event, 'id')!;
  const body = await event.req.json();
  const result = await db.update(scheduleSlots).set(body).where(eq(scheduleSlots.id, id)).returning();
  if (!result[0]) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' });
  }
  return result[0];
});
