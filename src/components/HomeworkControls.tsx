import React from 'react';
import { HomeworkConfig } from '../types';
import { Home, Clock, BookOpen, Calendar, ShieldAlert, CheckCircle } from 'lucide-react';

interface HomeworkControlsProps {
  homeworkConfig: HomeworkConfig;
  onChangeConfig: (newConfig: Partial<HomeworkConfig>) => void;
}

export const HomeworkControls: React.FC<HomeworkControlsProps> = ({
  homeworkConfig,
  onChangeConfig,
}) => {
  const days = [
    { num: 1, label: 'Hari ke-1 (Senin)', desc: 'Hari Non-Kelas 1' },
    { num: 2, label: 'Hari ke-2 (Selasa)', desc: 'Hari Non-Kelas 2' },
    { num: 3, label: 'Hari ke-3 (Rabu)', desc: 'Hari Non-Kelas 3' },
    { num: 4, label: 'Hari ke-4 (Kamis)', desc: 'Hari Non-Kelas 4' },
    { num: 5, label: 'Hari ke-5 (Jumat)', desc: 'Hari Non-Kelas 5' },
  ];

  const sheetOptions = [5, 6, 7, 8, 10];
  const timeOptions = [
    { val: 15, label: '15 Menit', note: 'Kecepatan Tinggi / Ringan' },
    { val: 20, label: '20 Menit', note: 'Standar Ideal (SCT)' },
    { val: 25, label: '25 Menit', note: 'Materi Rumit / Padat' },
    { val: 30, label: '30 Menit', note: 'Batas Maksimum Fokus' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-xs space-y-3.5">
      {/* Header Info Banner */}
      <div className="flex items-center gap-2 text-[#0056B3] border-b border-gray-100 pb-2">
        <Home className="w-4 h-4 text-[#0056B3]" />
        <span className="text-xs font-bold uppercase tracking-wider">
          Pengaturan Pekerjaan Rumah (PR Mandiri)
        </span>
      </div>

      {/* Ketentuan Prinsip Belajar Mandiri */}
      <div className="bg-blue-50/70 border border-blue-200/80 rounded p-2.5 space-y-1 text-xs text-blue-900">
        <div className="font-bold flex items-center gap-1.5 text-blue-950">
          <BookOpen className="w-3.5 h-3.5 text-[#0056B3]" />
          Ketentuan Porsi &amp; Target PR:
        </div>
        <p className="text-[11px] leading-relaxed text-blue-800">
          Pada hari di luar jadwal kelas, siswa mengerjakan <strong>5–10 lembar kerja/hari</strong> secara
          mandiri dengan target waktu penyelesaian <strong>15–30 menit sehari</strong> untuk melatih fokus
          dan daya tahan konsentrasi.
        </p>
      </div>

      {/* 1. Pilih Hari PR */}
      <div className="space-y-1.5">
        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
          <Calendar className="w-3 h-3 text-gray-400" />
          Pilih Jadwal Hari PR (Hari Non-Kelas):
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {days.map((d) => {
            const isSelected = homeworkConfig.dayNumber === d.num;
            return (
              <button
                key={d.num}
                type="button"
                id={`btn-hw-day-${d.num}`}
                onClick={() =>
                  onChangeConfig({
                    dayNumber: d.num,
                    dayLabel: `PR Hari ke-${d.num} (${d.label.split(' ')[2]?.replace(/[()]/g, '') || 'Non-Kelas'})`,
                  })
                }
                className={`p-2 rounded border text-left transition ${
                  isSelected
                    ? 'bg-[#0056B3] text-white border-[#0056B3] shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="font-bold text-xs">Hari ke-{d.num}</div>
                <div className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-gray-500'}`}>
                  {d.label.split(' ')[2] || 'Non-Kelas'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Porsi Lembar Harian (5 - 10 Lembar) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
            Porsi Lembar Harian:
          </label>
          <span className="text-xs font-bold text-[#0056B3] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
            {homeworkConfig.dailySheets} Lembar Kerja / Hari
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {sheetOptions.map((sheets) => {
            const isSelected = homeworkConfig.dailySheets === sheets;
            return (
              <button
                key={sheets}
                type="button"
                id={`btn-hw-sheets-${sheets}`}
                onClick={() => onChangeConfig({ dailySheets: sheets })}
                className={`py-1.5 text-xs font-semibold rounded border transition text-center ${
                  isSelected
                    ? 'bg-[#0056B3] text-white border-[#0056B3] shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {sheets} Lbr
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-gray-500 italic">
          *Porsi 10 lembar direkomendasikan untuk Level Dasar (6A–3A), dan 5–7 lembar untuk Level Menengah ke Atas.
        </p>
      </div>

      {/* 3. Target Waktu Pengerjaan (15 - 30 Menit) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3 h-3 text-gray-400" />
            Target Waktu Harian (SCT):
          </label>
          <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            {homeworkConfig.targetMinutes} Menit Sehari
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {timeOptions.map((t) => {
            const isSelected = homeworkConfig.targetMinutes === t.val;
            return (
              <button
                key={t.val}
                type="button"
                id={`btn-hw-time-${t.val}`}
                onClick={() => onChangeConfig({ targetMinutes: t.val })}
                className={`p-2 rounded border text-left transition ${
                  isSelected
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="font-bold text-xs">{t.label}</div>
                <div className={`text-[10px] ${isSelected ? 'text-amber-100' : 'text-gray-500'}`}>
                  {t.note}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
