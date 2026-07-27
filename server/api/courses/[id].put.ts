import { eq } from "drizzle-orm";
import { createError, getRouterParam, readBody } from "h3";
import { defineHandler } from "nitro";
import { db } from "../../db/index";
import { courseClasses, courses } from "../../db/schema";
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

	const { classes, ...courseData } = result.data;

	const updated = await db
		.update(courses)
		.set(courseData)
		.where(eq(courses.id, id))
		.returning();

	if (!updated[0]) {
		throw createError({ statusCode: 404, statusMessage: "Not found" });
	}

	if (classes !== undefined) {
		const existingClasses = await db
			.select()
			.from(courseClasses)
			.where(eq(courseClasses.courseId, id));

		const existingIds = new Set(classes.filter((c) => c.id).map((c) => c.id));
		const toDelete = existingClasses.filter((c) => !existingIds.has(c.id));

		for (const dc of toDelete) {
			await db.delete(courseClasses).where(eq(courseClasses.id, dc.id));
		}

		for (const cls of classes) {
			if (cls.id) {
				await db
					.update(courseClasses)
					.set({ label: cls.label, assignedLecturerNames: cls.assignedLecturerNames ?? [] })
					.where(eq(courseClasses.id, cls.id));
			} else {
				await db.insert(courseClasses).values({
					id: crypto.randomUUID(),
					courseId: id,
					label: cls.label,
					assignedLecturerNames: cls.assignedLecturerNames ?? [],
				});
			}
		}
	}

	const finalClasses = await db
		.select()
		.from(courseClasses)
		.where(eq(courseClasses.courseId, id));

	return { ...updated[0], classes: finalClasses };
});
