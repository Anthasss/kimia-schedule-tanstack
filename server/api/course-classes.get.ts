import { eq } from "drizzle-orm";
import { getQuery } from "h3";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courseClasses } from "../db/schema";

export default defineHandler(async (event) => {
	const query = getQuery(event);
	const courseId = query.courseId as string | undefined;

	if (courseId) {
		return db
			.select()
			.from(courseClasses)
			.where(eq(courseClasses.courseId, courseId));
	}

	return db.select().from(courseClasses);
});
