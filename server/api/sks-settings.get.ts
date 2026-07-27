import { defineHandler } from 'nitro';
import { db } from '../db/index';
import { sksSettings } from '../db/schema';
import { eq } from 'drizzle-orm';

export default defineHandler(async () => {
  const rows = await db.select().from(sksSettings).limit(1);
  return rows[0] || null;
});
