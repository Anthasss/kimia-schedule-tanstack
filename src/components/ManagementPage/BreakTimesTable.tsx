import { Clock, Plus, Pencil, Loader2, Trash2 } from 'lucide-react';
import React from 'react';
import type { BreakTime } from '../../types';

interface BreakTimesTableProps {
  breakTimes: BreakTime[];
  onAddBreak: () => void;
  onEditBreak: (breakTime: BreakTime) => void;
  onDeleteBreak: (id: string) => void;
  deletingBreakId: string | null;
}

export const BreakTimesTable: React.FC<BreakTimesTableProps> = ({
  breakTimes,
  onAddBreak,
  onEditBreak,
  onDeleteBreak,
  deletingBreakId,
}) => {
  return (
    <div className="bg-white border border-[#c4c6cf] rounded-xl overflow-hidden shadow-2xs">
      <div className="px-6 py-4 border-b border-[#c4c6cf] flex justify-between items-center bg-white">
        <div className="flex items-center gap-2">
          <Clock className="text-[#002045] h-[20px] w-[20px]" />
          <h3 className="font-headline-sm text-[18px] text-[#191c1e]">Break Times</h3>
        </div>
        <button
          onClick={onAddBreak}
          className="bg-[#002045] text-white px-3 py-1.5 rounded-md font-semibold text-[12px] flex items-center gap-1.5 hover:bg-opacity-90 transition-all cursor-pointer"
        >
          <Plus className="h-[16px] w-[16px]" />
          <span>New Break</span>
        </button>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f2f4f6]">
              <th className="px-6 py-3 font-semibold text-[12px] text-[#43474e] uppercase tracking-wider">
                Break Name
              </th>
              <th className="px-6 py-3 font-semibold text-[12px] text-[#43474e] uppercase tracking-wider">
                Start Time
              </th>
              <th className="px-6 py-3 font-semibold text-[12px] text-[#43474e] uppercase tracking-wider">
                End Time
              </th>
              <th className="px-6 py-3 font-semibold text-[12px] text-[#43474e] uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#c4c6cf] text-[13px]">
            {breakTimes.map((bt) => (
              <tr key={bt.id} className="hover:bg-[#f7f9fb] transition-colors group">
                <td className="px-6 py-3.5 font-semibold text-[#191c1e]">{bt.name}</td>
                <td className="px-6 py-3.5 text-[#43474e] font-mono-code">{bt.startTime}</td>
                <td className="px-6 py-3.5 text-[#43474e] font-mono-code">{bt.endTime}</td>
                <td className="px-6 py-3.5 text-right">
                  <button
                    onClick={() => onEditBreak(bt)}
                    className="p-1 text-[#43474e] hover:text-[#002045] cursor-pointer mr-1"
                  >
                    <Pencil className="h-[18px] w-[18px]" />
                  </button>
                  <button
                    onClick={() => onDeleteBreak(bt.id)}
                    disabled={deletingBreakId === bt.id}
                    className="p-1 text-[#43474e] hover:text-[#ba1a1a] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {deletingBreakId === bt.id ? (
                      <Loader2 className="animate-spin h-[18px] w-[18px]" />
                    ) : (
                      <Trash2 className="h-[18px] w-[18px]" />
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
