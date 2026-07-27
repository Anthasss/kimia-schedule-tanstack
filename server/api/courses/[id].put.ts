import { eq } from "drizzle-orm";
import { createError, getRouterParam, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../../db/index";
import { courses } from "../../db/schema";
import { coursesUpdateSchema } from "../_schemas";

export default defineHandler(async (event) => {
	const id = getRouterParam(event, "id");
	if (!id) {
		throw createError({
			statusCode: 400,
			statusMessage: "Missing route parameter: id",
		});
	}
	const body = await readBody(event);
	const result = coursesUpdateSchema.safeParse(body);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusMessage: "Validation failed",
			data: result.error.flatten(),
		});
	}
	const updated = await db
		.update(courses)
		.set(result.data)
		.where(eq(courses.id, id))
		.returning();
	if (!updated[0]) {
		throw createError({ statusCode: 404, statusMessage: "Not found" });
	}
	return updated[0];
});
