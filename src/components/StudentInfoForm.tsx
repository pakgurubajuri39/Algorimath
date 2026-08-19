import React from 'react';
import { StudentInfo } from '../types';
import { User } from 'lucide-react';

interface StudentInfoFormProps {
  studentInfo: StudentInfo;
  onUpdate: (info: Partial<StudentInfo>) => void;
}

export const StudentInfoForm: React.FC<StudentInfoFormProps> = ({ studentInfo, onUpdate }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-xs space-y-2.5">
      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
        <User className="w-3.5 h-3.5 text-[#0056B3]" />
        Identitas Siswa &amp; Rekap Nilai
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Nama Siswa</label>
          <div className="relative">
            <input
              type="text"
              id="student-name-input"
              value={studentInfo.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              placeholder="Nama lengkap..."
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white font-medium"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Tanggal</label>
          <div className="relative">
            <input
              type="date"
              id="student-date-input"
              value={studentInfo.date}
              onChange={(e) => onUpdate({ date: e.target.value })}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white font-medium"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Mulai</label>
          <div className="relative">
            <input
              type="time"
              id="student-start-time-input"
              value={studentInfo.startTime}
              onChange={(e) => onUpdate({ startTime: e.target.value })}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white font-mono"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Selesai</label>
          <div className="relative">
            <input
              type="time"
              id="student-end-time-input"
              value={studentInfo.endTime}
              onChange={(e) => onUpdate({ endTime: e.target.value })}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white font-mono"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Skor</label>
          <div className="relative">
            <input
              type="text"
              id="student-score-input"
              value={studentInfo.score}
              onChange={(e) => onUpdate({ score: e.target.value })}
              placeholder="Contoh: 100"
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white font-bold text-[#0056B3]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
