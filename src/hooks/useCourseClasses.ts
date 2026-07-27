import { useState } from "react";
import type { CourseClass } from "../types";

export function useCourseClasses() {
	const [courseClasses, setCourseClasses] = useState<CourseClass[]>([]);

	return { courseClasses, setCourseClasses };
}
