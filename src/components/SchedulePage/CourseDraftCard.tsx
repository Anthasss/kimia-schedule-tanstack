import type React from "react";
import type { Course, CourseClass, Lecturer } from "../../types";

interface CourseDraftCardProps {
	course: Course;
	classes: CourseClass[];
	lecturers: Lecturer[];
	isSelected: boolean;
	onSelect: () => void;
}

export const CourseDraftCard: React.FC<CourseDraftCardProps> = ({
	course,
	classes,
	lecturers,
	isSelected,
	onSelect,
}) => {
	const allLecturerNames = [
		...new Set(classes.flatMap((c) => c.assignedLecturerNames)),
	];
	const firstLecturer = lecturers.find((l) => l.name === allLecturerNames[0]);
	const lecturerColor = firstLecturer?.color || "#6366f1";

	return (
		<div
			onClick={onSelect}
			className={`rounded-lg p-3 transition-all cursor-pointer border ${
				isSelected
					? "border-[#002045]"
					: "border-[#c4c6cf] hover:border-[#002045]/30"
			}`}
			style={{
				borderLeftWidth: "3px",
				borderLeftColor: lecturerColor,
				backgroundColor: isSelected
					? `${lecturerColor}12`
					: `${lecturerColor}08`,
			}}
		>
			<div className="flex justify-between items-start">
				<div className="flex-1 min-w-0">
					<div className="flex items-center gap-2">
						<span className="text-[11px] font-bold px-1.5 py-0.5 bg-[#1a365d] text-white rounded">
							{course.code}
						</span>
						<span className="text-[12px] text-[#505f76] font-semibold">
							{course.sks} SKS
						</span>
						<span className="text-[11px] text-[#74777f] bg-[#f2f4f6] px-1.5 py-0.5 rounded">
							{classes.length} class{classes.length !== 1 ? "es" : ""}
						</span>
					</div>
					<h4 className="font-semibold text-[14px] text-[#191c1e] mt-1.5 leading-tight truncate">
						{course.title}
					</h4>
					<p className="text-[12px] text-[#43474e] mt-0.5 truncate">
						{allLecturerNames.length > 0
							? allLecturerNames.join(", ")
							: "Unassigned"}
					</p>
				</div>
			</div>
		</div>
	);
};
