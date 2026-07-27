import { useState } from "react";
import { toast } from "sonner";
import { apiDelete, apiPost, apiPut } from "../api";
import { CourseDetailPanel } from "../components/CoursesPage/CourseDetailPanel";
import { CoursesSidebar } from "../components/CoursesPage/CoursesSidebar";
import { PageHeader } from "../components/Shared/PageHeader";
import { useAppContext } from "../context/AppContext";
import type { Course } from "../types";

export function CoursesPage() {
	const { courses, setCourses, courseClasses, setCourseClasses, lecturers } =
		useAppContext();
	const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
	const [isCreating, setIsCreating] = useState(false);

	const selectedCourse = selectedCourseId
		? courses.find((c) => c.id === selectedCourseId) || null
		: null;
	const selectedClasses = selectedCourseId
		? courseClasses.filter((c) => c.courseId === selectedCourseId)
		: [];

	const handleAddCourse = () => {
		setSelectedCourseId(null);
		setIsCreating(true);
	};

	const handleSelectCourse = (id: string | null) => {
		setIsCreating(false);
		setSelectedCourseId(id);
	};

	const handleCancel = () => {
		setIsCreating(false);
		setSelectedCourseId(null);
	};

	const handleCreate = async (
		courseData: Omit<Course, "id">,
		classes: { label: string; assignedLecturerNames: string[] }[],
	) => {
		try {
			const result = await apiPost<
				Course & {
					classes: {
						id: string;
						courseId: string;
						label: string;
						assignedLecturerNames: string[];
					}[];
				}
			>("/api/courses", { ...courseData, classes });

			setCourses([...courses, result]);
			setCourseClasses([...courseClasses, ...result.classes]);
			setIsCreating(false);
			setSelectedCourseId(result.id);
			toast.success("Course created");
		} catch (err) {
			console.error(err);
			toast.error("Failed to create course");
		}
	};

	const handleSave = async (
		course: Course,
		updatedClasses: {
			id?: string;
			label: string;
			assignedLecturerNames: string[];
		}[],
	) => {
		try {
			const result = await apiPut<
				Course & {
					classes: {
						id: string;
						courseId: string;
						label: string;
						assignedLecturerNames: string[];
					}[];
				}
			>(`/api/courses/${course.id}`, {
				title: course.title,
				sks: course.sks,
				semester: course.semester,
				classes: updatedClasses,
			});

			setCourses(courses.map((c) => (c.id === result.id ? result : c)));
			setCourseClasses([
				...courseClasses.filter((c) => c.courseId !== result.id),
				...result.classes,
			]);
			toast.success("Course updated");
		} catch (err) {
			console.error(err);
			toast.error("Failed to update course");
		}
	};

	const handleDelete = async (id: string) => {
		if (!confirm("Delete this course and all its class sections?")) return;
		try {
			await apiDelete(`/api/courses/${id}`);
			setCourses(courses.filter((c) => c.id !== id));
			setCourseClasses(courseClasses.filter((c) => c.courseId !== id));
			setSelectedCourseId(null);
			setIsCreating(false);
			toast.success("Course deleted");
		} catch (err) {
			console.error(err);
			toast.error("Failed to delete course");
		}
	};

	return (
		<div className="flex flex-col flex-1 min-h-0 gap-6">
			<PageHeader
				title="Courses"
				subtitle="Manage courses, credits, class sections, and instructor assignments."
			/>

			<div className="flex flex-1 min-h-0 gap-6">
				<div className="flex-1 min-w-0 bg-white border border-[#c4c6cf] rounded-xl p-6 shadow-2xs overflow-y-auto custom-scrollbar">
					<CourseDetailPanel
						course={selectedCourse}
						classes={selectedClasses}
						lecturers={lecturers}
						isCreating={isCreating}
						onSave={handleSave}
						onCreate={handleCreate}
						onDelete={handleDelete}
						onCancel={handleCancel}
					/>
				</div>

				<div className="w-80 shrink-0 bg-white border border-[#c4c6cf] rounded-xl p-5 shadow-2xs flex flex-col min-h-0">
					<CoursesSidebar
						courses={courses}
						courseClasses={courseClasses}
						lecturers={lecturers}
						selectedCourseId={selectedCourseId}
						onSelectCourse={handleSelectCourse}
						onAddCourse={handleAddCourse}
					/>
				</div>
			</div>
		</div>
	);
}
