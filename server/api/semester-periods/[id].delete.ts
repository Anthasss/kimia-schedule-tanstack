import { defineHandler, getRouterParam } from 'nitro';
import { db } from '../../db/index';
import { semesterPeriods } from '../../db/schema';
import { eq } from 'drizzle-orm';

export default defineHandler(async ({ event }) => {
  const id = getRouterParam(event, 'id')!;
  const result = await db.delete(semesterPeriods).where(eq(semesterPeriods.id, id)).returning();
  if (!result[0]) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' });
  }
  return { success: true };
});
