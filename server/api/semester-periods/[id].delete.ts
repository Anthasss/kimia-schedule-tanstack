import { eq } from "drizzle-orm";
import { createError, getRouterParam } from "h3";
import { defineHandler } from "nitro";
import { db } from "../../db/index";
import { semesterPeriods } from "../../db/schema";

export default defineHandler(async (event) => {
	const id = getRouterParam(event, "id");
	if (!id) {
		throw createError({
			statusCode: 400,
			statusMessage: "Missing route parameter: id",
		});
	}
	const result = await db
		.delete(semesterPeriods)
		.where(eq(semesterPeriods.id, id))
		.returning();
	if (!result[0]) {
		throw createError({ statusCode: 404, statusMessage: "Not found" });
	}
	return { success: true };
});
