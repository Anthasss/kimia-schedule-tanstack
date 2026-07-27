import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { scheduleSlots } from '../db/schema';

export default defineHandler(async () => {
  await db.delete(scheduleSlots);
  return { success: true };
});
