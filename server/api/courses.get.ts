import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { courses } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(courses);
  return rows;
});
