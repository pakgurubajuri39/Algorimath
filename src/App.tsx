import React, { useState, useEffect, useRef } from 'react';
import { KUMON_LEVELS, GRADE_GROUP_MAP } from './data/kumonCurriculum';
import { GeneratedDocument, GradeGroup, StudentInfo, DocumentMode, HomeworkConfig } from './types';
import { generateWorksheetData, generateHomeworkData, generatePretestData } from './utils/mathEngine';
import { generateStandaloneHtml } from './utils/htmlGenerator';
import { AuthLockModal } from './components/AuthLockModal';
import { HeaderNav } from './components/HeaderNav';
import { LevelSelector } from './components/LevelSelector';
import { HomeworkControls } from './components/HomeworkControls';
import { StudentInfoForm } from './components/StudentInfoForm';
import { InteractiveSolver } from './components/InteractiveSolver';
import { AiCustomGenerator } from './components/AiCustomGenerator';
import {
  Printer,
  Download,
  Copy,
  Check,
  Sparkles,
  FileCode,
  FileCheck2,
  RefreshCw,
  ExternalLink,
  BookOpen,
  HelpCircle,
  Award,
  Home,
} from 'lucide-react';

export default function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('algorimath_auth') === 'true';
  });
  const [authError, setAuthError] = useState<string | null>(null);

  // App Modes & Tabs
  const [activeMode, setActiveMode] = useState<DocumentMode>('worksheet');
  const [activeViewTab, setActiveViewTab] = useState<'preview' | 'interactive' | 'code'>('preview');

  // Selected Level & Topic
  const [selectedLevelId, setSelectedLevelId] = useState<string>('E');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('e-fraction-add');
  const [selectedPretestGroup, setSelectedPretestGroup] = useState<GradeGroup>('sd_lanjut');

  // Homework Configuration (5-10 Lembar, 15-30 Menit)
  const [homeworkConfig, setHomeworkConfig] = useState<HomeworkConfig>({
    dayNumber: 1,
    dayLabel: 'PR Hari ke-1 (Senin / Non-Kelas)',
    dailySheets: 5,
    targetMinutes: 20,
    targetMinutesRange: '15–30 Menit / Hari',
    totalDaysInPack: 5,
    parentSupervisionNote: 'Dikerjakan mandiri di rumah pada hari di luar jadwal kelas.',
  });

  // Student Information
  const [studentInfo, setStudentInfo] = useState<StudentInfo>({
    name: '',
    date: new Date().toISOString().substring(0, 10),
    startTime: '',
    endTime: '',
    score: '',
  });

  // Current Generated Document
  const [currentDoc, setCurrentDoc] = useState<GeneratedDocument | null>(null);
  const [customHtmlOverride, setCustomHtmlOverride] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Authenticate verification function
  const handleAuthenticate = async (enteredPassword: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/verify-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: enteredPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('algorimath_auth', 'true');
        setAuthError(null);
        return true;
      } else {
        setAuthError(
          'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.'
        );
        return false;
      }
    } catch {
      // Fallback local check
      if (enteredPassword === 'bajuri39') {
        setIsAuthenticated(true);
        sessionStorage.setItem('algorimath_auth', 'true');
        setAuthError(null);
        return true;
      }
      setAuthError(
        'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.'
      );
      return false;
    }
  };

  // Generate Document when level/topic/mode/hwConfig changes
  const buildCurrentDocument = () => {
    setIsGenerating(true);
    setCustomHtmlOverride(null);
    try {
      if (activeMode === 'worksheet') {
        const doc = generateWorksheetData(selectedLevelId, selectedTopicId, studentInfo);
        setCurrentDoc(doc);
      } else if (activeMode === 'homework') {
        const doc = generateHomeworkData(selectedLevelId, selectedTopicId, homeworkConfig, studentInfo);
        setCurrentDoc(doc);
      } else if (activeMode === 'pretest') {
        const doc = generatePretestData(selectedPretestGroup, studentInfo);
        setCurrentDoc(doc);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (activeMode !== 'ai_custom') {
      buildCurrentDocument();
    }
  }, [
    activeMode,
    selectedLevelId,
    selectedTopicId,
    selectedPretestGroup,
    homeworkConfig.dayNumber,
    homeworkConfig.dailySheets,
    homeworkConfig.targetMinutes,
  ]);

  // When studentInfo updates, refresh the rawHtml of the currentDoc
  const handleUpdateStudentInfo = (updated: Partial<StudentInfo>) => {
    setStudentInfo((prev) => {
      const next = { ...prev, ...updated };
      if (currentDoc && !customHtmlOverride) {
        const updatedHtml = generateStandaloneHtml(currentDoc, next);
        setCurrentDoc((d) => (d ? { ...d, rawHtml: updatedHtml } : null));
      }
      return next;
    });
  };

  // Active HTML string (either from custom AI override or current doc)
  const activeHtml = customHtmlOverride || currentDoc?.rawHtml || '';

  // Print Action
  const handlePrint = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.focus();
      iframeRef.current.contentWindow.print();
    } else {
      window.print();
    }
  };

  // Copy HTML
  const handleCopyHtml = () => {
    navigator.clipboard.writeText(activeHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Download HTML file
  const handleDownloadHtml = () => {
    const filename = `${currentDoc?.title.toLowerCase().replace(/[^a-z0-9]/g, '_') || 'algorimath_worksheet'}.html`;
    const blob = new Blob([activeHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex flex-col text-[#111] font-sans antialiased">
      {/* Security Auth Modal */}
      <AuthLockModal
        isAuthenticated={isAuthenticated}
        onAuthenticate={handleAuthenticate}
        authError={authError}
      />

      {/* Main Header & Navbar */}
      <HeaderNav
        activeMode={activeMode}
        onChangeMode={(m) => {
          setActiveMode(m);
          setCustomHtmlOverride(null);
        }}
        activeViewTab={activeViewTab}
        onChangeViewTab={setActiveViewTab}
        currentDoc={currentDoc}
        onPrint={handlePrint}
        onDownloadHtml={handleDownloadHtml}
        onCopyHtml={handleCopyHtml}
        onRegenerateSeed={buildCurrentDocument}
        isGenerating={isGenerating}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Generator Controls & Level Hierarchy (4 Cols on Large Screens) */}
        <aside className="lg:col-span-4 space-y-3.5">
          {/* Mode Info Card */}
          <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0056B3]">
                {activeMode === 'worksheet'
                  ? '[B] Lembar Kerja Kelas'
                  : activeMode === 'homework'
                  ? '[C] Pekerjaan Rumah (PR Mandiri)'
                  : activeMode === 'pretest'
                  ? '[A] Placement Test'
                  : 'AI Custom Prompt'}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 font-mono text-gray-600 border border-gray-200">
                Print Ready HTML
              </span>
            </div>

            {activeMode === 'worksheet' && (
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Menghasilkan <strong>Lembar Kerja Kelas</strong> bergradasi (Mudah ke Sulit) dilengkapi
                Contoh Pengerjaan Bertahap (Step-by-Step) dan Kunci Jawaban otomatis pindah halaman baru saat dicetak.
              </p>
            )}

            {activeMode === 'homework' && (
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Menghasilkan <strong>Paket Pekerjaan Rumah (PR Mandiri)</strong>: Pada hari-hari di luar
                jadwal kelas, siswa diberikan porsi <strong>5–10 lembar kerja/hari</strong> untuk dikerjakan
                mandiri di rumah dengan target waktu pengerjaan <strong>15–30 menit sehari</strong>. Dilengkapi
                kolom paraf orang tua dan tabel log pemantauan harian.
              </p>
            )}

            {activeMode === 'pretest' && (
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Menghasilkan <strong>15-20 Soal Diagnostik Bertingkat</strong> untuk menentukan level
                awal siswa, dilengkapi Matriks Rekomendasi Level berdasarkan skor perolehan.
              </p>
            )}

            {activeMode === 'ai_custom' && (
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                Gunakan kecerdasan buatan Gemini untuk membuat variasi soal cerita, ujian kontekstual, atau latihan khusus.
              </p>
            )}

            <div className="mt-2.5 bg-blue-50/80 border border-blue-100 rounded p-2.5 text-[11px] text-blue-900 italic">
              ✨ Format matematika terstandarisasi dengan penulisan pecahan vertikal presisi tinggi.
            </div>
          </div>

          {/* Homework Specific Config Controls (when in homework mode) */}
          {activeMode === 'homework' && (
            <HomeworkControls
              homeworkConfig={homeworkConfig}
              onChangeConfig={(updated) => setHomeworkConfig((prev) => ({ ...prev, ...updated }))}
            />
          )}

          {/* Pretest Group Selector (when in pretest mode) */}
          {activeMode === 'pretest' && (
            <div className="bg-white border border-gray-200 rounded-lg p-3.5 shadow-xs space-y-2.5">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Pilih Kelompok Jenjang Diagnostik:
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {(['sd_awal', 'sd_lanjut', 'smp', 'sma', 'advanced'] as GradeGroup[]).map((groupKey) => {
                  const group = GRADE_GROUP_MAP[groupKey];
                  const isSelected = selectedPretestGroup === groupKey;
                  return (
                    <button
                      key={groupKey}
                      type="button"
                      id={`btn-pretest-group-${groupKey}`}
                      onClick={() => setSelectedPretestGroup(groupKey)}
                      className={`p-2.5 rounded border text-left transition ${
                        isSelected
                          ? 'bg-blue-50 border-[#0056B3] text-[#0056B3] shadow-xs'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="font-bold text-xs">{group.label}</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{group.desc}</div>
                      <div className="text-[10px] text-[#0056B3] font-mono mt-0.5">
                        Cakupan: {group.levels.join(', ')}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Kumon Levels Selector (when in worksheet or homework mode) */}
          {(activeMode === 'worksheet' || activeMode === 'homework') && (
            <LevelSelector
              selectedLevelId={selectedLevelId}
              onSelectLevel={(lvlId) => {
                setSelectedLevelId(lvlId);
                const lvl = KUMON_LEVELS.find((l) => l.id === lvlId);
                if (lvl && lvl.defaultTopics.length > 0) {
                  setSelectedTopicId(lvl.defaultTopics[0].id);
                }
              }}
              selectedTopicId={selectedTopicId}
              onSelectTopic={setSelectedTopicId}
            />
          )}

          {/* Student Identitas Form */}
          <StudentInfoForm studentInfo={studentInfo} onUpdate={handleUpdateStudentInfo} />
        </aside>

        {/* Right Column: Studio Workspace & Output View (8 Cols on Large Screens) */}
        <section className="lg:col-span-8 space-y-3.5">
          {/* AI Custom Mode View */}
          {activeMode === 'ai_custom' && (
            <AiCustomGenerator
              studentInfo={studentInfo}
              onGeneratedHtml={(html) => {
                setCustomHtmlOverride(html);
                setActiveViewTab('preview');
              }}
            />
          )}

          {/* View Tab 1: Live Print Preview (Iframe with exact printable layout) */}
          {activeViewTab === 'preview' && (
            <div className="bg-white border border-gray-300 rounded-lg shadow-sm overflow-hidden flex flex-col h-[820px]">
              {/* Document Toolbar */}
              <div className="bg-gray-900 text-white px-3.5 py-2 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full bg-green-400"></span>
                  <span className="font-semibold text-gray-200">
                    {currentDoc?.title || 'Algorimath Standalone Sheet'}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={handleCopyHtml}
                    className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded border border-gray-700 transition flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Tersalin!' : 'Salin HTML'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded border border-gray-700 transition flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh .html</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn-print bg-[#0056B3] hover:bg-[#004494] text-white font-semibold rounded shadow-xs transition flex items-center gap-1.5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak / PDF</span>
                  </button>
                </div>
              </div>

              {/* Iframe Preview Container */}
              <div className="flex-1 bg-[#E5E7EB] p-2 sm:p-4 overflow-auto flex justify-center">
                <div className="w-full max-w-[850px] bg-white shadow-md rounded border border-gray-300 overflow-hidden">
                  <iframe
                    ref={iframeRef}
                    title="Algorimath Printable Document"
                    srcDoc={activeHtml}
                    className="w-full h-[760px] border-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* View Tab 2: Interactive Student Solver */}
          {activeViewTab === 'interactive' && currentDoc && (
            <InteractiveSolver
              document={currentDoc}
              studentInfo={studentInfo}
              onUpdateStudentInfo={handleUpdateStudentInfo}
            />
          )}

          {/* View Tab 3: HTML Source Code View */}
          {activeViewTab === 'code' && (
            <div className="bg-gray-900 border border-gray-800 rounded-lg shadow-sm overflow-hidden flex flex-col h-[820px]">
              <div className="px-4 py-2 bg-gray-950 border-b border-gray-800 text-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-blue-400" />
                  <span className="font-mono text-gray-300">standalone_worksheet.html</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyHtml}
                    className="px-3 py-1 bg-[#0056B3] hover:bg-[#004494] text-white rounded font-medium transition flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Tersalin!' : 'Salin Kode HTML'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadHtml}
                    className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded font-medium border border-gray-700 transition flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh File</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-auto font-mono text-xs text-gray-300 leading-relaxed bg-gray-900 select-all">
                <pre>{activeHtml}</pre>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Global Footer */}
      <footer className="bg-white border-t border-gray-200 py-3 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Algorimath Generator Engine &bull; Sistem Matematika Berjenjang Ala Kumon</span>
          <span className="font-semibold text-gray-700">@Copyright by. Pak GuruAI</span>
        </div>
      </footer>
    </div>
  );
}
