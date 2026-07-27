import { useState } from 'react';
import type { ScheduleSlot } from '../types';

export function useScheduleData() {
  const [scheduleSlots, setScheduleSlots] = useState<ScheduleSlot[]>([]);

  return { scheduleSlots, setScheduleSlots };
}
