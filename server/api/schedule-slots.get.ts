import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { scheduleSlots } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(scheduleSlots);
  return rows;
});
