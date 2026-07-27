import { createError, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courseClasses, courses } from "../db/schema";
import { coursesCreateSchema } from "./_schemas";

export default defineHandler(async (event) => {
	const body = await readBody(event);
	const result = coursesCreateSchema.safeParse(body);
	if (!result.success) {
		throw createError({
			statusCode: 400,
			statusMessage: "Validation failed",
			data: result.error.flatten(),
		});
	}
	try {
		const courseId = crypto.randomUUID();
		const { classes, ...courseData } = result.data;

		const inserted = await db
			.insert(courses)
			.values({ ...courseData, id: courseId })
			.returning();

		let createdClasses: { id: string; courseId: string; label: string; assignedLecturerNames: string[] }[] = [];
		if (classes && classes.length > 0) {
			const classRows = classes.map((c) => ({
				id: crypto.randomUUID(),
				courseId,
				label: c.label,
				assignedLecturerNames: c.assignedLecturerNames ?? [],
			}));
			createdClasses = await db
				.insert(courseClasses)
				.values(classRows)
				.returning();
		}

		return { ...inserted[0], classes: createdClasses };
	} catch (e: unknown) {
		const code =
			typeof e === "object" && e !== null && "code" in e
				? (e as { code: string }).code
				: undefined;
		if (code === "23505") {
			throw createError({
				statusCode: 409,
				statusMessage: "A course with this code already exists",
			});
		}
		throw createError({
			statusCode: 500,
			statusMessage: "Internal server error",
		});
	}
});
