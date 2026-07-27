import { eq } from "drizzle-orm";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courses, scheduleSlots } from "../db/schema";

export default defineHandler(async () => {
	const rows = await db
		.select({
			id: scheduleSlots.id,
			courseId: scheduleSlots.courseId,
			courseCode: courses.code,
			courseTitle: courses.title,
			sks: courses.sks,
			lecturerName: scheduleSlots.lecturerName,
			roomId: scheduleSlots.roomId,
			roomName: scheduleSlots.roomName,
			day: scheduleSlots.day,
			timeSlot: scheduleSlots.timeSlot,
			hasConflict: scheduleSlots.hasConflict,
			conflictReason: scheduleSlots.conflictReason,
		})
		.from(scheduleSlots)
		.leftJoin(courses, eq(scheduleSlots.courseId, courses.id));
	return rows;
});
