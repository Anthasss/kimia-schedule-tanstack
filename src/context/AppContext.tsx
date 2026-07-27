import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRooms } from '../hooks/useRooms';
import { useLecturers } from '../hooks/useLecturers';
import { useBreakTimes } from '../hooks/useBreakTimes';
import { useSksSettings } from '../hooks/useSksSettings';
import { useScheduleData } from '../hooks/useScheduleData';
import { useCourses } from '../hooks/useCourses';
import { useSemesterPeriods } from '../hooks/useSemesterPeriods';
import type { Room, Lecturer, BreakTime, SksSettings, ScheduleSlot, Course, SemesterPeriod } from '../types';

interface AppContextType {
  pendingAdds: ScheduleSlot[];
  setPendingAdds: React.Dispatch<React.SetStateAction<ScheduleSlot[]>>;
  pendingRemoves: string[];
  setPendingRemoves: React.Dispatch<React.SetStateAction<string[]>>;

  rooms: Room[];
  setRooms: React.Dispatch<React.SetStateAction<Room[]>>;
  addRoom: (data: Omit<Room, 'id'>) => Promise<void>;
  deleteRoom: (id: string) => Promise<void>;
  deletingRoomId: string | null;

  lecturers: Lecturer[];
  setLecturers: React.Dispatch<React.SetStateAction<Lecturer[]>>;
  addLecturer: (data: Omit<Lecturer, 'id'>) => Promise<void>;

  breakTimes: BreakTime[];
  setBreakTimes: React.Dispatch<React.SetStateAction<BreakTime[]>>;
  addBreakTime: (data: Omit<BreakTime, 'id'>) => Promise<void>;
  deleteBreakTime: (id: string) => Promise<void>;
  deletingBreakId: string | null;

  sksSettings: SksSettings;
  setSksSettings: React.Dispatch<React.SetStateAction<SksSettings>>;
  saveSksSettings: (data: Partial<SksSettings>) => Promise<void>;
  isSavingSettings: boolean;
  handlePeriodChange: (period: SemesterPeriod, periods: SemesterPeriod[]) => Promise<void>;

  scheduleSlots: ScheduleSlot[];
  setScheduleSlots: React.Dispatch<React.SetStateAction<ScheduleSlot[]>>;

  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;

  semesterPeriods: SemesterPeriod[];
  setSemesterPeriods: React.Dispatch<React.SetStateAction<SemesterPeriod[]>>;

  showNewRecordModal: boolean;
  setShowNewRecordModal: (show: boolean) => void;
  initialRecordType: string;
  setInitialRecordType: (type: string) => void;
  showReportModal: boolean;
  setShowReportModal: (show: boolean) => void;
  showExportModal: boolean;
  setShowExportModal: (show: boolean) => void;
  showSettingsModal: boolean;
  setShowSettingsModal: (show: boolean) => void;
  handleOpenNewRecordModal: (initialType?: string) => void;
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pendingAdds, setPendingAdds] = useState<ScheduleSlot[]>([]);
  const [pendingRemoves, setPendingRemoves] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const { rooms, setRooms, addRoom, deleteRoom, deletingRoomId } = useRooms();
  const { lecturers, setLecturers, addLecturer } = useLecturers();
  const { breakTimes, setBreakTimes, addBreakTime, deleteBreakTime, deletingBreakId } = useBreakTimes();
  const { sksSettings, setSksSettings, saveSksSettings, isSavingSettings, handlePeriodChange } = useSksSettings();
  const { scheduleSlots, setScheduleSlots } = useScheduleData();
  const { courses, setCourses } = useCourses();
  const { semesterPeriods, setSemesterPeriods } = useSemesterPeriods();

  const [showNewRecordModal, setShowNewRecordModal] = useState(false);
  const [initialRecordType, setInitialRecordType] = useState('Room');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const handleOpenNewRecordModal = (initialType: string = 'Room') => {
    setInitialRecordType(initialType);
    setShowNewRecordModal(true);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const [
          roomsRes,
          breakTimesRes,
          sksSettingsRes,
          lecturersRes,
          coursesRes,
          scheduleSlotsRes,
          semesterPeriodsRes,
        ] = await Promise.all([
          fetch('/api/rooms').then((r) => r.json()),
          fetch('/api/break-times').then((r) => r.json()),
          fetch('/api/sks-settings').then((r) => r.json()),
          fetch('/api/lecturers').then((r) => r.json()),
          fetch('/api/courses').then((r) => r.json()),
          fetch('/api/schedule-slots').then((r) => r.json()),
          fetch('/api/semester-periods').then((r) => r.json()),
        ]);

        setRooms(roomsRes);
        setBreakTimes(breakTimesRes);
        if (sksSettingsRes) setSksSettings(sksSettingsRes);
        setLecturers(lecturersRes);
        setCourses(coursesRes);
        setScheduleSlots(scheduleSlotsRes);
        setSemesterPeriods(semesterPeriodsRes);
      } catch (err) {
        console.error('Failed to fetch initial data', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [setRooms, setBreakTimes, setSksSettings, setLecturers, setCourses, setScheduleSlots, setSemesterPeriods]);

  return (
    <AppContext.Provider
      value={{
        pendingAdds,
        setPendingAdds,
        pendingRemoves,
        setPendingRemoves,
        rooms,
        setRooms,
        addRoom,
        deleteRoom,
        deletingRoomId,
        lecturers,
        setLecturers,
        addLecturer,
        breakTimes,
        setBreakTimes,
        addBreakTime,
        deleteBreakTime,
        deletingBreakId,
        sksSettings,
        setSksSettings,
        saveSksSettings,
        isSavingSettings,
        handlePeriodChange,
        scheduleSlots,
        setScheduleSlots,
        courses,
        setCourses,
        semesterPeriods,
        setSemesterPeriods,
        showNewRecordModal,
        setShowNewRecordModal,
        initialRecordType,
        setInitialRecordType,
        showReportModal,
        setShowReportModal,
        showExportModal,
        setShowExportModal,
        showSettingsModal,
        setShowSettingsModal,
        handleOpenNewRecordModal,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppContextProvider');
  }
  return context;
};
