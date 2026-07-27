import { useEffect, useMemo, useState } from "react";
import type { Course, CourseClass, ScheduleSlot } from "../types";

export function useUnscheduledCourses(
	courses: Course[],
	courseClasses: CourseClass[],
	scheduleSlots: ScheduleSlot[],
	currentPeriod: { year: string; semester: 1 | 2 } | null,
) {
	const [draftSearch, setDraftSearch] = useState("");
	const [selectedExpandedDraft, setSelectedExpandedDraft] = useState<
		string | null
	>(null);

	const unscheduledCourses = useMemo(
		() =>
			courses
				.filter((c) => !scheduleSlots.some((s) => s.courseId === c.id))
				.filter((c) => {
					const classes = courseClasses.filter((cl) => cl.courseId === c.id);
					return classes.some((cl) => cl.assignedLecturerNames.length > 0);
				})
				.filter((c) => {
					if (!currentPeriod) return true;
					if (c.semester === "Both") return true;
					if (currentPeriod.semester === 1) return c.semester === "Ganjil";
					if (currentPeriod.semester === 2) return c.semester === "Genap";
					return false;
				})
				.sort((a, b) => a.title.localeCompare(b.title)),
		[courses, courseClasses, scheduleSlots, currentPeriod],
	);

	const filteredDraftPool = useMemo(
		() =>
			unscheduledCourses.filter((item) => {
				const q = draftSearch.toLowerCase();
				const matchesCourse =
					item.code.toLowerCase().includes(q) ||
					item.title.toLowerCase().includes(q);
				const classes = courseClasses.filter((cl) => cl.courseId === item.id);
				const matchesLecturer = classes.some((cl) =>
					cl.assignedLecturerNames.some((name) =>
						name.toLowerCase().includes(q),
					),
				);
				return matchesCourse || matchesLecturer;
			}),
		[unscheduledCourses, courseClasses, draftSearch],
	);

	const activeDraftItem = useMemo(
		() =>
			unscheduledCourses.find((c) => c.id === selectedExpandedDraft) || null,
		[unscheduledCourses, selectedExpandedDraft],
	);

	useEffect(() => {
		if (unscheduledCourses.length > 0 && !selectedExpandedDraft) {
			setSelectedExpandedDraft(unscheduledCourses[0].id);
		}
	}, [unscheduledCourses, selectedExpandedDraft]);

	return {
		draftSearch,
		setDraftSearch,
		selectedExpandedDraft,
		setSelectedExpandedDraft,
		unscheduledCourses,
		filteredDraftPool,
		activeDraftItem,
	};
}
