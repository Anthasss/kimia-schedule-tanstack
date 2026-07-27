import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courseClasses, courses } from "../db/schema";
import { eq } from "drizzle-orm";

export default defineHandler(async () => {
	const rows = await db.select().from(courses);
	const allClasses = await db.select().from(courseClasses);

	const coursesWithClasses = rows.map((course) => ({
		...course,
		classes: allClasses.filter((c) => c.courseId === course.id),
	}));

	return coursesWithClasses;
});
