import { eq } from "drizzle-orm";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courses, rooms, scheduleSlots } from "../db/schema";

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
			roomName: rooms.name,
			day: scheduleSlots.day,
			timeSlot: scheduleSlots.timeSlot,
		})
		.from(scheduleSlots)
		.leftJoin(courses, eq(scheduleSlots.courseId, courses.id))
		.leftJoin(rooms, eq(scheduleSlots.roomId, rooms.id));
	return rows;
});
