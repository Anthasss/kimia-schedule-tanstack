import { z } from "zod";

export const roomsCreateSchema = z.object({
	name: z.string().min(1),
});

export const roomsUpdateSchema = z.object({
	name: z.string().min(1).optional(),
});

export const breakTimesCreateSchema = z.object({
	name: z.string().min(1),
	startTime: z.string().min(1),
	endTime: z.string().min(1),
});

export const breakTimesUpdateSchema = z.object({
	name: z.string().min(1).optional(),
	startTime: z.string().min(1).optional(),
	endTime: z.string().min(1).optional(),
});

export const semesterPeriodsCreateSchema = z.object({
	year: z.string().min(1),
	semester: z.number().int().min(1).max(3),
});

export const semesterPeriodsUpdateSchema = z.object({
	year: z.string().min(1).optional(),
	semester: z.number().int().min(1).max(3).optional(),
});

export const sksSettingsCreateSchema = z.object({
	durationPerSks: z.number().int().min(1),
	activeDays: z.array(z.string()).optional(),
	dayStartTime: z.string().min(1),
	dayEndTime: z.string().min(1),
	currentPeriodId: z.string().nullable().optional(),
});

export const sksSettingsUpdateSchema = z.object({
	durationPerSks: z.number().int().min(1).optional(),
	activeDays: z.array(z.string()).optional(),
	dayStartTime: z.string().min(1).optional(),
	dayEndTime: z.string().min(1).optional(),
	currentPeriodId: z.string().nullable().optional(),
});

export const lecturersCreateSchema = z.object({
	name: z.string().min(1),
	color: z.string().min(1),
});

export const lecturersUpdateSchema = z.object({
	name: z.string().min(1).optional(),
	color: z.string().min(1).optional(),
});

export const coursesCreateSchema = z.object({
	code: z.string().min(1),
	title: z.string().min(1),
	sks: z.number().int().min(1),
	semester: z.string().min(1).optional(),
	classes: z
		.array(
			z.object({
				label: z.string().min(1),
				assignedLecturerNames: z.array(z.string()).optional(),
			}),
		)
		.optional(),
});

export const coursesUpdateSchema = z.object({
	code: z.string().min(1).optional(),
	title: z.string().min(1).optional(),
	sks: z.number().int().min(1).optional(),
	semester: z.string().min(1).optional(),
	classes: z
		.array(
			z.object({
				id: z.string().optional(),
				label: z.string().min(1),
				assignedLecturerNames: z.array(z.string()).optional(),
			}),
		)
		.optional(),
});

export const courseClassesUpdateSchema = z.object({
	assignedLecturerNames: z.array(z.string()),
});

export const scheduleSlotsCreateSchema = z.object({
	courseId: z.string().min(1),
	classId: z.string().min(1),
	classLabel: z.string().min(1),
	courseCode: z.string().min(1),
	courseTitle: z.string().min(1),
	sks: z.number().int().min(1),
	lecturerName: z.string().min(1),
	roomId: z.string().min(1),
	day: z.enum([
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
		"Sunday",
	]),
	timeSlot: z.string().min(1),
});

export const scheduleSlotsUpdateSchema = z.object({
	courseId: z.string().min(1).optional(),
	classId: z.string().min(1).optional(),
	classLabel: z.string().min(1).optional(),
	courseCode: z.string().min(1).optional(),
	courseTitle: z.string().min(1).optional(),
	sks: z.number().int().min(1).optional(),
	lecturerName: z.string().min(1).optional(),
	roomId: z.string().min(1).optional(),
	day: z
		.enum([
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday",
			"Sunday",
		])
		.optional(),
	timeSlot: z.string().min(1).optional(),
});
