import { eq } from "drizzle-orm";
import { defineHandler } from "nitro";
import { db } from "../db/index";
import { courses, rooms, scheduleSlots } from "../db/schema";

export default defineHandler(async () => {
	const rows = await db
		.select({
			id: scheduleSlots.id,
			courseId: scheduleSlots.courseId,
			classId: scheduleSlots.classId,
			classLabel: scheduleSlots.classLabel,
			courseCode: scheduleSlots.courseCode,
			courseTitle: scheduleSlots.courseTitle,
			sks: scheduleSlots.sks,
			lecturerName: scheduleSlots.lecturerName,
			roomId: scheduleSlots.roomId,
			roomName: rooms.name,
			day: scheduleSlots.day,
			timeSlot: scheduleSlots.timeSlot,
		})
		.from(scheduleSlots)
		.leftJoin(rooms, eq(scheduleSlots.roomId, rooms.id));
	return rows;
});
