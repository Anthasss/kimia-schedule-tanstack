import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { rooms } from '../db/schema';

export default defineHandler(async () => {
  const rows = await db.select().from(rooms);
  return rows;
});
