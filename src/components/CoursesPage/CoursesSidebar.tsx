import { Plus, Search } from "lucide-react";
import type React from "react";
import { useMemo, useState } from "react";
import type { Course, CourseClass, Lecturer } from "../../types";
import { CourseDraftCard } from "../SchedulePage/CourseDraftCard";

interface CoursesSidebarProps {
	courses: Course[];
	courseClasses: CourseClass[];
	lecturers: Lecturer[];
	selectedCourseId: string | null;
	onSelectCourse: (id: string | null) => void;
	onAddCourse: () => void;
}

export const CoursesSidebar: React.FC<CoursesSidebarProps> = ({
	courses,
	courseClasses,
	lecturers,
	selectedCourseId,
	onSelectCourse,
	onAddCourse,
}) => {
	const [search, setSearch] = useState("");

	const filteredCourses = useMemo(() => {
		const q = search.toLowerCase();
		return courses.filter((c) => {
			const matchesCourse =
				c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q);
			const courseClassList = courseClasses.filter(
				(cl) => cl.courseId === c.id,
			);
			const matchesLecturer = courseClassList.some((cl) =>
				cl.assignedLecturerNames.some((name) => name.toLowerCase().includes(q)),
			);
			return matchesCourse || matchesLecturer;
		});
	}, [courses, courseClasses, search]);

	return (
		<div className="flex flex-col h-full">
			<div className="flex justify-between items-center border-b border-[#c4c6cf] pb-3 shrink-0">
				<h3 className="font-headline-sm text-[17px] text-[#191c1e] font-bold">
					Courses
				</h3>
				<span className="text-[12px] font-bold bg-[#002045] text-white px-2.5 py-0.5">
					{courses.length}
				</span>
			</div>

			<div className="relative shrink-0 mt-4">
				<Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#43474e] h-[17px] w-[17px]" />
				<input
					type="text"
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					placeholder="Search code, title, or lecturer..."
					className="w-full bg-[#f2f4f6] border border-[#c4c6cf] rounded-md py-1.5 pl-8 pr-3 text-[13px] text-[#191c1e] focus:ring-1 focus:ring-[#002045] outline-none"
				/>
			</div>

			<div className="flex-1 overflow-y-auto min-h-0 space-y-3 custom-scrollbar pr-1 mt-4">
				{filteredCourses.map((course) => (
					<CourseDraftCard
						key={course.id}
						course={course}
						classes={courseClasses.filter((c) => c.courseId === course.id)}
						lecturers={lecturers}
						isSelected={selectedCourseId === course.id}
						onSelect={() =>
							onSelectCourse(selectedCourseId === course.id ? null : course.id)
						}
					/>
				))}

				{filteredCourses.length === 0 && (
					<div className="p-4 text-center text-[13px] text-[#74777f] italic bg-[#f7f9fb] rounded-lg border border-[#c4c6cf]">
						{courses.length === 0
							? "No courses defined yet."
							: "No matching courses found."}
					</div>
				)}
			</div>

			<button
				type="button"
				onClick={onAddCourse}
				className="w-full py-2 border border-dashed border-[#c4c6cf] rounded-lg text-[13px] text-[#002045] font-semibold hover:bg-[#f2f4f6] transition-colors flex items-center justify-center gap-1 cursor-pointer shrink-0 mt-4"
			>
				<Plus className="h-[17px] w-[17px]" />
				<span>Add New Course</span>
			</button>
		</div>
	);
};
