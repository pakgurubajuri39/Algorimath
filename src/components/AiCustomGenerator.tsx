import React, { useState } from 'react';
import { Sparkles, Wand2, RefreshCw, AlertCircle } from 'lucide-react';
import { KUMON_LEVELS } from '../data/kumonCurriculum';
import { StudentInfo } from '../types';

interface AiCustomGeneratorProps {
  onGeneratedHtml: (html: string) => void;
  studentInfo: StudentInfo;
}

export const AiCustomGenerator: React.FC<AiCustomGeneratorProps> = ({
  onGeneratedHtml,
  studentInfo,
}) => {
  const [selectedLevel, setSelectedLevel] = useState('E');
  const [mode, setMode] = useState<'worksheet' | 'pretest'>('worksheet');
  const [topic, setTopic] = useState('Pecahan Campuran & Operasi Hitung');
  const [customPrompt, setCustomPrompt] = useState(
    'Buat 20 soal bergradasi dari mudah ke sulit dengan variasi pecahan senilai, penjumlahan beda penyebut, dan 3 soal kontekstual di akhir.'
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const quickPresets = [
    {
      title: 'Soal Cerita Pecahan',
      level: 'E',
      topic: 'Pecahan Campuran Kehidupan Sehari-hari',
      prompt: 'Buat lembar kerja 20 soal dengan 5 soal cerita kontekstual bertingkat tentang resep kue dan pembagian tanah.',
    },
    {
      title: 'Sistem Persamaan Aljabar',
      level: 'H',
      topic: 'SPLDV Eliminasi & Substitusi',
      prompt: 'Buat lembar kerja 20 soal SPLDV dengan contoh penyelesaian metode eliminasi bertahap yang sangat detail.',
    },
    {
      title: 'Kalkulus Turunan',
      level: 'N',
      topic: 'Turunan Fungsi Aljabar & Titik Stasioner',
      prompt: 'Buat 20 soal turunan f\'(x) bergradasi mulai dari aturan pangkat sederhana hingga aturan perkalian dan rantai.',
    },
    {
      title: 'Placement Test SMP',
      level: 'G',
      mode: 'pretest' as const,
      topic: 'Pretest Diagnostik SMP Terpadu',
      prompt: 'Buat 15 soal diagnostik untuk menentukan apakah siswa cocok mulai di Level G, H, atau I.',
    },
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/generate-ai-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: 'bajuri39',
          mode,
          level: selectedLevel,
          topic,
          customPrompt,
          studentInfo,
        }),
      });

      const data = await res.json();
      if (data.success && data.html) {
        onGeneratedHtml(data.html);
      } else {
        setErrorMsg(data.message || 'Gagal menghasilkan lembar kerja AI.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi gangguan jaringan saat menghubungi server AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs space-y-4">
      <div className="flex items-center gap-2.5 border-b border-gray-100 pb-2.5">
        <div className="p-1.5 bg-purple-700 text-white rounded shadow-xs">
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>
        <div>
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
            Generator Kustom AI (Gemini 2.5 Flash)
          </h2>
          <p className="text-[11px] text-gray-500">
            Hasilkan lembar kerja mandiri atau pretest khusus dengan instruksi kontekstual
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Quick Presets */}
      <div>
        <label className="block text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wider">
          Template Cepat:
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
          {quickPresets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedLevel(p.level);
                setTopic(p.topic);
                setCustomPrompt(p.prompt);
                if (p.mode) setMode(p.mode);
              }}
              className="p-2 rounded border border-gray-200 bg-gray-50 hover:bg-purple-50 hover:border-purple-300 text-left transition"
            >
              <div className="font-bold text-xs text-gray-800 flex items-center justify-between">
                <span>{p.title}</span>
                <span className="text-[9px] bg-gray-200 text-gray-700 px-1 py-0.2 rounded font-mono">
                  {p.level}
                </span>
              </div>
              <div className="text-[10px] text-gray-500 mt-0.5 line-clamp-2">{p.prompt}</div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Jenis Dokumen</label>
            <select
              value={mode}
              onChange={(e: any) => setMode(e.target.value)}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:ring-1 focus:ring-[#0056B3] font-medium"
            >
              <option value="worksheet">[B] Lembar Kerja Harian (20 Soal Graded)</option>
              <option value="pretest">[A] Placement Test / Pretest Diagnostik</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Tingkatan Kumon</label>
            <select
              value={selectedLevel}
              onChange={(e) => {
                const newLvl = e.target.value;
                setSelectedLevel(newLvl);
                const found = KUMON_LEVELS.find((l) => l.id === newLvl);
                if (found && found.defaultTopics.length > 0) {
                  setTopic(found.defaultTopics[0].name);
                }
              }}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:ring-1 focus:ring-[#0056B3] font-semibold"
            >
              {KUMON_LEVELS.map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {lvl.name} ({lvl.gradeLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">Fokus Subtopik / Materi</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:ring-1 focus:ring-[#0056B3] font-medium"
            >
              {(KUMON_LEVELS.find((l) => l.id === selectedLevel)?.defaultTopics || []).map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-[10px] font-bold uppercase text-gray-500 tracking-wider">
            Instruksi Khusus
          </label>
          <textarea
            rows={2}
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Tuliskan spesifikasi detail soal yang diinginkan..."
            className="w-full px-2.5 py-1.5 text-xs bg-gray-50 border border-gray-300 rounded focus:ring-1 focus:ring-[#0056B3] font-normal leading-relaxed"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-1.5 bg-[#0056B3] hover:bg-[#004494] disabled:opacity-50 text-white text-xs font-semibold rounded shadow-xs transition flex items-center gap-1.5"
          >
            {loading ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Memproses AI...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-3.5 h-3.5" />
                <span>Hasilkan Dokumen AI</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
