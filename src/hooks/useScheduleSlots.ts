import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiDelete, apiPost } from "../api";
import type {
	Course,
	CourseClass,
	DayOfWeek,
	Room,
	ScheduleSlot,
} from "../types";

interface UseScheduleSlotsParams {
	scheduleSlots: ScheduleSlot[];
	setScheduleSlots: React.Dispatch<React.SetStateAction<ScheduleSlot[]>>;
	rooms: Room[];
	days: DayOfWeek[];
	timeSlots: string[];
	courseClasses: CourseClass[];
	setSelectedExpandedDraft: (id: string | null) => void;
	pendingAdds: ScheduleSlot[];
	setPendingAdds: React.Dispatch<React.SetStateAction<ScheduleSlot[]>>;
	pendingRemoves: string[];
	setPendingRemoves: React.Dispatch<React.SetStateAction<string[]>>;
}

export function useScheduleSlots({
	scheduleSlots,
	setScheduleSlots,
	rooms,
	days,
	timeSlots,
	courseClasses,
	setSelectedExpandedDraft,
	pendingAdds,
	setPendingAdds,
	pendingRemoves,
	setPendingRemoves,
}: UseScheduleSlotsParams) {
	const [isSaving, setIsSaving] = useState(false);
	const [assignDay, setAssignDay] = useState<DayOfWeek>("Monday");
	const [assignTimeSlot, setAssignTimeSlot] = useState("");
	const [assignRoomId, setAssignRoomId] = useState("r5");

	useEffect(() => {
		if (timeSlots.length > 0 && !timeSlots.includes(assignTimeSlot)) {
			setAssignTimeSlot(timeSlots[0]);
		}
	}, [timeSlots, assignTimeSlot]);

	const isDirty = pendingAdds.length > 0 || pendingRemoves.length > 0;

	const placeDraftOnGrid = useCallback(
		async (
			course: Course,
			unscheduledCourses: Course[],
			targetDay?: DayOfWeek,
			targetTimeSlot?: string,
			targetRoomId?: string,
		) => {
			const day = targetDay || (days.includes(assignDay) ? assignDay : days[0]);
			const timeSlot = targetTimeSlot || assignTimeSlot;
			const roomId = targetRoomId || assignRoomId;
			const selectedRoom = rooms.find((r) => r.id === roomId) || rooms[0];

			const classes = courseClasses.filter((c) => c.courseId === course.id);
			const firstClass = classes[0];
			const lecturerName = firstClass?.assignedLecturerNames[0] || "Unassigned";

			const tempId = `local-${crypto.randomUUID()}`;

			const slotData: ScheduleSlot = {
				id: tempId,
				courseId: course.id,
				classId: firstClass?.id || "",
				classLabel: firstClass?.label || "A",
				courseCode: course.code,
				courseTitle: course.title,
				sks: course.sks,
				lecturerName,
				roomId: selectedRoom.id,
				roomName: selectedRoom.name,
				day,
				timeSlot,
			};

			setScheduleSlots([...scheduleSlots, slotData]);
			setPendingAdds((prev) => [...prev, slotData]);

			const remaining = unscheduledCourses.filter((c) => c.id !== course.id);
			if (remaining.length > 0) {
				setSelectedExpandedDraft(remaining[0].id);
			} else {
				setSelectedExpandedDraft(null);
			}
		},
		[
			scheduleSlots,
			setScheduleSlots,
			rooms,
			days,
			assignDay,
			assignTimeSlot,
			assignRoomId,
			courseClasses,
			setSelectedExpandedDraft,
			setPendingAdds,
		],
	);

	const removeSlotFromGrid = useCallback(
		async (slotId: string) => {
			setScheduleSlots(scheduleSlots.filter((s) => s.id !== slotId));
			setSelectedExpandedDraft(null);

			if (slotId.startsWith("local-")) {
				setPendingAdds((prev) => prev.filter((s) => s.id !== slotId));
			} else {
				setPendingRemoves((prev) => [...prev, slotId]);
			}
		},
		[
			scheduleSlots,
			setScheduleSlots,
			setSelectedExpandedDraft,
			setPendingAdds,
			setPendingRemoves,
		],
	);

	const saveChanges = useCallback(async () => {
		if (!isDirty) return;

		setIsSaving(true);

		try {
			const addResults = await Promise.allSettled(
				pendingAdds.map((slot) => {
					const {
						id: _id,
						courseCode: _cc,
						courseTitle: _ct,
						sks: _sks,
						roomName: _rn,
						classLabel: _cl,
						...body
					} = slot;
					return apiPost<ScheduleSlot>("/api/schedule-slots", body);
				}),
			);

			const removeResults = await Promise.allSettled(
				pendingRemoves.map((slotId) =>
					apiDelete(`/api/schedule-slots/${slotId}`),
				),
			);

			const failedAdds = addResults.filter(
				(r) => r.status === "rejected",
			).length;
			const failedRemoves = removeResults.filter(
				(r) => r.status === "rejected",
			).length;

			const freshRes = await fetch("/api/schedule-slots");
			const freshSlots = await freshRes.json();
			setScheduleSlots(freshSlots);

			setPendingAdds([]);
			setPendingRemoves([]);

			if (failedAdds > 0 || failedRemoves > 0) {
				toast.warning(
					`Saved with issues: ${failedAdds} adds and ${failedRemoves} removes failed`,
				);
			} else {
				toast.success("Schedule saved successfully");
			}
		} catch (err) {
			console.error(err);
			toast.error("Failed to save schedule");
		} finally {
			setIsSaving(false);
		}
	}, [
		isDirty,
		pendingAdds,
		pendingRemoves,
		setScheduleSlots,
		setPendingAdds,
		setPendingRemoves,
	]);

	return {
		placeDraftOnGrid,
		removeSlotFromGrid,
		isDirty,
		isSaving,
		saveChanges,
		assignDay,
		setAssignDay,
		assignTimeSlot,
		setAssignTimeSlot,
		assignRoomId,
		setAssignRoomId,
	};
}
