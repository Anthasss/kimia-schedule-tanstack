import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { lecturers } from '../db/schema';

export default defineHandler(async ({ event }) => {
  const body = await event.req.json();
  const id = crypto.randomUUID();
  const result = await db.insert(lecturers).values({ id, ...body }).returning();
  return result[0];
});
