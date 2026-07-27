import { Download, Plus } from 'lucide-react';
import React, { useState } from 'react';
import type { Room, BreakTime } from '../types';
import { PageHeader } from '../components/Shared/PageHeader';
import { RoomsTable } from '../components/ManagementPage/RoomsTable';
import { TimeSettings } from '../components/ManagementPage/TimeSettings';
import { BreakTimesTable } from '../components/ManagementPage/BreakTimesTable';
import { EditRoomModal } from '../components/ManagementPage/EditRoomModal';
import { EditBreakModal } from '../components/ManagementPage/EditBreakModal';
import { useAppContext } from '../context/AppContext';

export function ManagementPage() {
  const {
    rooms,
    setRooms,
    breakTimes,
    setBreakTimes,
    sksSettings,
    setSksSettings,
    handleOpenNewRecordModal,
    setShowExportModal,
    deleteRoom,
    deletingRoomId,
    deleteBreakTime,
    deletingBreakId,
    saveSksSettings,
    isSavingSettings,
  } = useAppContext();

  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [editingBreak, setEditingBreak] = useState<BreakTime | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Basic Data Management"
        subtitle="Manage institutional resources and academic parameters."
        actions={
          <>
            <button
              onClick={() => setShowExportModal(true)}
              className="bg-white border border-[#c4c6cf] px-4 py-2 rounded-lg font-semibold text-[12px] text-[#191c1e] flex items-center gap-2 hover:bg-[#f2f4f6] transition-colors shadow-2xs cursor-pointer active:scale-95"
            >
              <Download className="h-[18px] w-[18px]" />
              <span>Export Data</span>
            </button>
            <button
              onClick={() => handleOpenNewRecordModal()}
              className="bg-[#002045] text-white px-4 py-2 rounded-lg font-semibold text-[12px] flex items-center gap-2 hover:bg-opacity-90 active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              <Plus className="h-[18px] w-[18px]" />
              <span>New Record</span>
            </button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7">
          <RoomsTable
            rooms={rooms}
            onAddRoom={() => handleOpenNewRecordModal('Room')}
            onEditRoom={setEditingRoom}
            onDeleteRoom={deleteRoom}
            deletingRoomId={deletingRoomId}
          />
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
          <TimeSettings
            sksSettings={sksSettings}
            setSksSettings={setSksSettings}
            onSave={saveSksSettings}
            isSaving={isSavingSettings}
          />

          <BreakTimesTable
            breakTimes={breakTimes}
            onAddBreak={() => handleOpenNewRecordModal('Break Time')}
            onEditBreak={setEditingBreak}
            onDeleteBreak={deleteBreakTime}
            deletingBreakId={deletingBreakId}
          />
        </div>
      </div>

      {editingRoom && (
        <EditRoomModal
          room={editingRoom}
          onClose={() => setEditingRoom(null)}
          onSave={(updated) => {
            setRooms(rooms.map((r) => (r.id === updated.id ? updated : r)));
            setEditingRoom(null);
          }}
        />
      )}

      {editingBreak && (
        <EditBreakModal
          breakTime={editingBreak}
          onClose={() => setEditingBreak(null)}
          onSave={(updated) => {
            setBreakTimes(breakTimes.map((b) => (b.id === updated.id ? updated : b)));
            setEditingBreak(null);
          }}
        />
      )}
    </div>
  );
}
