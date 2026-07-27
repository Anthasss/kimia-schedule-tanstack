import { Loader2, Plus, Trash2, X } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import type { Course, CourseClass, Lecturer } from "../../types";

interface CourseDetailPanelProps {
	course: Course | null;
	classes: CourseClass[];
	lecturers: Lecturer[];
	isCreating: boolean;
	onSave: (
		course: Course,
		classes: { id?: string; label: string; assignedLecturerNames: string[] }[],
	) => Promise<void>;
	onCreate: (
		course: Omit<Course, "id">,
		classes: { label: string; assignedLecturerNames: string[] }[],
	) => Promise<void>;
	onDelete: (id: string) => void;
	onCancel: () => void;
}

function getClassLetter(index: number) {
	return String.fromCharCode(65 + index);
}

export const CourseDetailPanel: React.FC<CourseDetailPanelProps> = ({
	course,
	classes,
	lecturers,
	isCreating,
	onSave,
	onCreate,
	onDelete,
	onCancel,
}) => {
	const [code, setCode] = useState("");
	const [title, setTitle] = useState("");
	const [sks, setSks] = useState(3);
	const [semester, setSemester] = useState("Both");
	const [draftClasses, setDraftClasses] = useState<
		{ id?: string; label: string; assignedLecturerNames: string[] }[]
	>([]);
	const [isSaving, setIsSaving] = useState(false);
	const [lecturerDropdownOpen, setLecturerDropdownOpen] = useState<
		number | null
	>(null);

	useEffect(() => {
		if (isCreating) {
			setCode("");
			setTitle("");
			setSks(3);
			setSemester("Both");
			setDraftClasses([{ label: "A", assignedLecturerNames: [] }]);
		} else if (course) {
			setCode(course.code);
			setTitle(course.title);
			setSks(course.sks);
			setSemester(course.semester);
			setDraftClasses(
				classes.map((c) => ({
					id: c.id,
					label: c.label,
					assignedLecturerNames: [...c.assignedLecturerNames],
				})),
			);
		}
	}, [course, classes, isCreating]);

	if (!isCreating && !course) {
		return (
			<div className="flex items-center justify-center h-full">
				<div className="text-center max-w-md">
					<div className="text-[48px] mb-4">📚</div>
					<h2 className="font-headline-sm text-[18px] text-[#191c1e] mb-2">
						No Course Selected
					</h2>
					<p className="text-[13px] text-[#74777f]">
						Select a course from the sidebar to view its details, or click "Add
						New Course" to create one.
					</p>
				</div>
			</div>
		);
	}

	const handleAddClass = () => {
		const nextLetter = getClassLetter(draftClasses.length);
		setDraftClasses([
			...draftClasses,
			{ label: nextLetter, assignedLecturerNames: [] },
		]);
	};

	const handleRemoveClass = (index: number) => {
		setDraftClasses(draftClasses.filter((_, i) => i !== index));
	};

	const handleAddLecturer = (classIndex: number, lecturerName: string) => {
		setDraftClasses(
			draftClasses.map((c, i) =>
				i === classIndex
					? {
							...c,
							assignedLecturerNames: [...c.assignedLecturerNames, lecturerName],
						}
					: c,
			),
		);
		setLecturerDropdownOpen(null);
	};

	const handleRemoveLecturer = (classIndex: number, lecturerName: string) => {
		setDraftClasses(
			draftClasses.map((c, i) =>
				i === classIndex
					? {
							...c,
							assignedLecturerNames: c.assignedLecturerNames.filter(
								(n) => n !== lecturerName,
							),
						}
					: c,
			),
		);
	};

	const handleSave = async () => {
		if (!code || !title) return;
		setIsSaving(true);
		try {
			if (isCreating) {
				await onCreate(
					{ code, title, sks, semester },
					draftClasses.map((c) => ({
						label: c.label,
						assignedLecturerNames: c.assignedLecturerNames,
					})),
				);
			} else if (course) {
				await onSave(course, draftClasses);
			}
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="flex flex-col h-full overflow-y-auto custom-scrollbar pr-1">
			<h3 className="font-headline-sm text-[18px] text-[#191c1e] font-bold mb-4">
				{isCreating ? "New Course" : `Edit: ${course?.code}`}
			</h3>

			<div className="space-y-4 text-[13px]">
				<div className="grid grid-cols-2 gap-4">
					<div>
						<label
							htmlFor="course-code"
							className="block text-[#43474e] font-semibold mb-1"
						>
							Course Code
						</label>
						<input
							id="course-code"
							type="text"
							placeholder="e.g. CS-302"
							value={code}
							onChange={(e) => setCode(e.target.value)}
							className="w-full bg-[#f2f4f6] px-3 py-2 rounded border border-[#c4c6cf] outline-none font-mono-code"
						/>
					</div>
					<div>
						<label
							htmlFor="course-sks"
							className="block text-[#43474e] font-semibold mb-1"
						>
							SKS Credits
						</label>
						<input
							id="course-sks"
							type="number"
							value={sks}
							onChange={(e) => setSks(parseInt(e.target.value, 10) || 2)}
							className="w-full bg-[#f2f4f6] px-3 py-2 rounded border border-[#c4c6cf] outline-none"
						/>
					</div>
				</div>
				<div>
					<label
						htmlFor="course-title"
						className="block text-[#43474e] font-semibold mb-1"
					>
						Course Title
					</label>
					<input
						id="course-title"
						type="text"
						placeholder="e.g. Operating Systems Design"
						value={title}
						onChange={(e) => setTitle(e.target.value)}
						className="w-full bg-[#f2f4f6] px-3 py-2 rounded border border-[#c4c6cf] outline-none"
					/>
				</div>
				<div>
					<label
						htmlFor="course-semester"
						className="block text-[#43474e] font-semibold mb-1"
					>
						Semester
					</label>
					<select
						id="course-semester"
						value={semester}
						onChange={(e) => setSemester(e.target.value)}
						className="w-full bg-[#f2f4f6] px-3 py-2 rounded border border-[#c4c6cf] outline-none"
					>
						<option value="Ganjil">Ganjil</option>
						<option value="Genap">Genap</option>
						<option value="Both">Both</option>
					</select>
				</div>
			</div>

			<div className="mt-6">
				<div className="flex items-center justify-between mb-3">
					<h4 className="font-semibold text-[14px] text-[#191c1e]">
						Class Sections
					</h4>
					<span className="text-[12px] text-[#74777f]">
						{draftClasses.length} section
						{draftClasses.length !== 1 ? "s" : ""}
					</span>
				</div>

				<div className="space-y-3">
					{draftClasses.map((cls, classIndex) => {
						const availableLecturers = lecturers.filter(
							(l) => !cls.assignedLecturerNames.includes(l.name),
						);
						return (
							<div
								key={cls.id || `new-${classIndex}`}
								className="border border-[#c4c6cf] rounded-lg p-3 bg-[#f9fafb]"
							>
								<div className="flex items-center justify-between mb-2">
									<span className="font-bold text-[#002045] text-[15px]">
										Class {cls.label}
									</span>
									{draftClasses.length > 1 && (
										<button
											type="button"
											onClick={() => handleRemoveClass(classIndex)}
											className="text-[#74777f] hover:text-[#ba1a1a] cursor-pointer transition-colors"
											title="Remove class section"
										>
											<Trash2 className="h-[16px] w-[16px]" />
										</button>
									)}
								</div>

								<div className="flex flex-wrap gap-1.5 mb-2">
									{cls.assignedLecturerNames.map((name) => {
										const lecturer = lecturers.find((l) => l.name === name);
										const color = lecturer?.color || "#6366f1";
										return (
											<span
												key={name}
												className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12px] font-medium text-white"
												style={{ backgroundColor: color }}
											>
												{name}
												<button
													type="button"
													onClick={() => handleRemoveLecturer(classIndex, name)}
													className="hover:bg-white/20 rounded-full cursor-pointer"
												>
													<X className="h-[12px] w-[12px]" />
												</button>
											</span>
										);
									})}
									{cls.assignedLecturerNames.length === 0 && (
										<span className="text-[12px] text-[#74777f] italic">
											No lecturers assigned
										</span>
									)}
								</div>

								{availableLecturers.length > 0 && (
									<div className="relative">
										<button
											type="button"
											onClick={() =>
												setLecturerDropdownOpen(
													lecturerDropdownOpen === classIndex
														? null
														: classIndex,
												)
											}
											className="text-[12px] text-[#002045] font-semibold hover:underline cursor-pointer flex items-center gap-1"
										>
											<Plus className="h-[14px] w-[14px]" />
											Add lecturer
										</button>
										{lecturerDropdownOpen === classIndex && (
											<div className="absolute left-0 top-full mt-1 bg-white border border-[#c4c6cf] rounded-lg shadow-lg z-50 py-1 text-[13px] max-h-[160px] overflow-y-auto w-56">
												{availableLecturers.map((l) => (
													<button
														type="button"
														key={l.id}
														onClick={() =>
															handleAddLecturer(classIndex, l.name)
														}
														className="w-full text-left px-3 py-2 hover:bg-[#f2f4f6] flex items-center gap-2"
													>
														<span
															className="w-2.5 h-2.5 rounded-full shrink-0"
															style={{ backgroundColor: l.color }}
														/>
														{l.name}
													</button>
												))}
											</div>
										)}
									</div>
								)}
							</div>
						);
					})}
				</div>

				<button
					type="button"
					onClick={handleAddClass}
					className="w-full py-2 border border-dashed border-[#c4c6cf] rounded-lg text-[13px] text-[#43474e] font-semibold hover:bg-[#f2f4f6] transition-colors flex items-center justify-center gap-1 cursor-pointer mt-3"
				>
					<Plus className="h-[16px] w-[16px]" />
					<span>Add Class Section</span>
				</button>
			</div>

			<div className="flex justify-between items-center pt-4 mt-6 border-t border-[#c4c6cf]">
				<div>
					{!isCreating && course && (
						<button
							type="button"
							onClick={() => onDelete(course.id)}
							className="px-4 py-2 text-[13px] text-[#ba1a1a] font-semibold hover:bg-[#fef2f2] rounded cursor-pointer"
						>
							Delete Course
						</button>
					)}
				</div>
				<div className="flex gap-2">
					<button
						type="button"
						onClick={onCancel}
						className="px-4 py-2 rounded text-[13px] text-[#43474e] hover:bg-[#f2f4f6] cursor-pointer"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={handleSave}
						disabled={isSaving || !code || !title}
						className="px-4 py-2 bg-[#002045] text-white rounded text-[13px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
					>
						{isSaving ? (
							<>
								<Loader2 className="animate-spin h-[17px] w-[17px]" />
								<span>Saving...</span>
							</>
						) : (
							<span>{isCreating ? "Create Course" : "Save Changes"}</span>
						)}
					</button>
				</div>
			</div>
		</div>
	);
};
