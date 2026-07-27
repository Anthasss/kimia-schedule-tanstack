import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { semesterPeriods } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(semesterPeriods);
  return rows;
});
