import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { lecturers } from "../db/schema";
import { lecturersCreateSchema } from "./_schemas";

export default defineHandler(async (event) => {
	const body = await readBody(event);
	const result = lecturersCreateSchema.safeParse(body);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusMessage: "Validation failed",
			data: result.error.flatten(),
		});
	}
	try {
		const id = crypto.randomUUID();
		const inserted = await db
			.insert(lecturers)
			.values({ ...result.data, id })
			.returning();
		return inserted[0];
	} catch (e: unknown) {
		const code =
			typeof e === "object" && e !== null && "code" in e
				? (e as { code: string }).code
				: undefined;
		if (code === "23505") {
			throw createError({
				statusCode: 409,
				statusMessage: "A lecturer with this name already exists",
			});
		}
		throw createError({
			statusCode: 500,
			statusMessage: "Internal server error",
		});
	}
});
