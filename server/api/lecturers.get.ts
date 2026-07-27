import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { lecturers } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(lecturers);
  return rows;
});
