import { useNavigate } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import React, { useCallback, useState } from "react";
import { toast } from "sonner";
import { apiDelete } from "../api";
import { AddPeriodModal } from "../components/SchedulePage/AddPeriodModal";
import { ScheduleDayGrid } from "../components/SchedulePage/ScheduleDayGrid";
import { ScheduleLayout } from "../components/SchedulePage/ScheduleLayout";
import { UnscheduledCoursesSidebar } from "../components/SchedulePage/UnscheduledCoursesSidebar";
import { useAppContext } from "../context/AppContext";
import { useScheduleSlots } from "../hooks/useScheduleSlots";
import { useScheduleTimeSlots } from "../hooks/useScheduleTimeSlots";
import { useUnscheduledCourses } from "../hooks/useUnscheduledCourses";
import type { DayOfWeek } from "../types";
import { exportScheduleToExcel } from "../utils/exportToExcel";

function getDefaultYearOptions() {
	const current = new Date().getFullYear();
	const years: string[] = [];
	for (let i = -1; i <= 3; i++) {
		years.push(String(current + i));
	}
	return years;
}

export function SchedulePage() {
	const {
		rooms,
		scheduleSlots,
		setScheduleSlots,
		courses,
		courseClasses,
		lecturers,
		sksSettings,
		setSksSettings,
		breakTimes,
		semesterPeriods,
		setSemesterPeriods,
		pendingAdds,
		setPendingAdds,
		pendingRemoves,
		setPendingRemoves,
		handlePeriodChange,
	} = useAppContext();

	const navigate = useNavigate();
	const yearOptions = getDefaultYearOptions();

	const [showAddPeriodModal, setShowAddPeriodModal] = useState(false);

	const currentPeriod: { year: string; semester: 1 | 2 } | null =
		React.useMemo(() => {
			if (!sksSettings.currentPeriodId) return null;
			const found = semesterPeriods.find(
				(p) => p.id === sksSettings.currentPeriodId,
			);
			return found
				? { year: found.year, semester: found.semester as 1 | 2 }
				: null;
		}, [semesterPeriods, sksSettings.currentPeriodId]);

	const handleExport = useCallback(() => {
		exportScheduleToExcel(
			scheduleSlots,
			rooms,
			sksSettings,
			breakTimes,
			lecturers,
		);
	}, [scheduleSlots, rooms, sksSettings, breakTimes, lecturers]);

	const handleResetSchedule = useCallback(async () => {
		try {
			await apiDelete("/api/schedule-slots", { confirm: true });
		} catch {
			toast.warning(
				"Could not clear server data, but local schedule has been reset",
			);
		}

		setScheduleSlots([]);
		setPendingAdds([]);
		setPendingRemoves([]);
		toast.success("Schedule has been reset");
	}, [setScheduleSlots, setPendingAdds, setPendingRemoves]);

	const { days, timeSlots, gridRows, slotRowLabels } = useScheduleTimeSlots(
		sksSettings,
		breakTimes,
	);

	const {
		draftSearch,
		setDraftSearch,
		selectedExpandedDraft,
		setSelectedExpandedDraft,
		unscheduledCourses,
		filteredDraftPool,
		activeDraftItem,
	} = useUnscheduledCourses(
		courses,
		courseClasses,
		scheduleSlots,
		currentPeriod,
	);

	const {
		placeDraftOnGrid,
		removeSlotFromGrid,
		isDirty,
		isSaving,
		saveChanges,
		setAssignDay,
		setAssignTimeSlot,
		setAssignRoomId,
	} = useScheduleSlots({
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
	});

	const handleSelectEmpty = (
		day: DayOfWeek,
		timeSlot: string,
		roomId: string,
	) => {
		setAssignDay(day);
		setAssignTimeSlot(timeSlot);
		setAssignRoomId(roomId);
		setSelectedExpandedDraft(unscheduledCourses[0]?.id || null);
	};

	return (
		<ScheduleLayout
			sidebar={
				<UnscheduledCoursesSidebar
					unscheduledCourses={unscheduledCourses}
					filteredDraftPool={filteredDraftPool}
					courseClasses={courseClasses}
					lecturers={lecturers}
					draftSearch={draftSearch}
					coursesCount={courses.length}
					isDirty={isDirty}
					isSaving={isSaving}
					selectedCourseId={selectedExpandedDraft}
					currentPeriod={currentPeriod}
					savedPeriods={semesterPeriods.map((p) => ({
						year: p.year,
						semester: p.semester as 1 | 2,
					}))}
					onSearchChange={setDraftSearch}
					onSelectCourse={setSelectedExpandedDraft}
					onNavigateToCourses={() => navigate({ to: "/courses" })}
					onSave={saveChanges}
					onPeriodChange={handlePeriodChange}
					onOpenAddPeriod={() => setShowAddPeriodModal(true)}
					onExport={handleExport}
					onReset={handleResetSchedule}
				/>
			}
		>
			{currentPeriod ? (
				<div className="space-y-6 overflow-y-auto overflow-x-auto custom-scrollbar pr-1">
					{days.map((day) => (
						<ScheduleDayGrid
							key={day}
							day={day}
							gridRooms={rooms}
							gridRows={gridRows}
							slotRowLabels={slotRowLabels}
							scheduleSlots={scheduleSlots}
							lecturers={lecturers}
							activeDraftItem={activeDraftItem}
							unscheduledCourses={unscheduledCourses}
							onPlaceDraft={(course, day, timeSlot, roomId) =>
								placeDraftOnGrid(
									course,
									unscheduledCourses,
									day,
									timeSlot,
									roomId,
								)
							}
							onRemoveSlot={removeSlotFromGrid}
							onSelectEmpty={handleSelectEmpty}
						/>
					))}
				</div>
			) : (
				<div className="flex items-center justify-center h-full">
					<div className="text-center max-w-md">
						<Calendar className="text-[#c4c6cf] mb-4 h-[48px] w-[48px]" />
						<h2 className="font-headline-sm text-[18px] text-[#191c1e] mb-2">
							No Semester Period Selected
						</h2>
						<p className="text-[13px] text-[#74777f]">
							Use the settings icon in the sidebar to add or select a semester
							period.
						</p>
					</div>
				</div>
			)}

			<AddPeriodModal
				isOpen={showAddPeriodModal}
				onClose={() => setShowAddPeriodModal(false)}
				yearOptions={yearOptions}
				semesterPeriods={semesterPeriods}
				setSemesterPeriods={setSemesterPeriods}
				sksSettings={sksSettings}
				setSksSettings={setSksSettings}
			/>
		</ScheduleLayout>
	);
}
