import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { breakTimes } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(breakTimes);
  return rows;
});
