import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { semesterPeriods } from "../db/schema";
import { semesterPeriodsCreateSchema } from "./_schemas";

export default defineHandler(async (event) => {
	const body = await readBody(event);
	const result = semesterPeriodsCreateSchema.safeParse(body);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusMessage: "Validation failed",
			data: result.error.flatten(),
		});
	}
	const id = crypto.randomUUID();
	const inserted = await db
		.insert(semesterPeriods)
		.values({ ...result.data, id })
		.returning();
	return inserted[0];
});
