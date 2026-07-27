import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { scheduleSlots } from "../db/schema";

// DANGER: This endpoint deletes ALL schedule slots with no WHERE clause.
// It requires an explicit confirmation flag to prevent accidental data loss.
export default defineHandler(async (event) => {
	const body = await readBody(event);
	if (body.confirm !== true) {
		throw createError({
			statusCode: 400,
			statusMessage: 'Set "confirm": true to delete all schedule slots',
		});
	}
	await db.delete(scheduleSlots);
	return { success: true };
});
