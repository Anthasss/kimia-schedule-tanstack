import { useMemo } from "react";
import type { BreakTime, SksSettings } from "../types";
import { computeTimeSlots } from "../utils/scheduleTimeSlots";

export type { ComputedTimeSlots, GridRow } from "../utils/scheduleTimeSlots";

export function useScheduleTimeSlots(
	sksSettings: SksSettings,
	breakTimes: BreakTime[],
) {
	return useMemo(
		() => computeTimeSlots(sksSettings, breakTimes),
		[sksSettings, breakTimes],
	);
}
