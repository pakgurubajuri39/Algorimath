import React from 'react';
import {
  FileText,
  CheckSquare,
  Sparkles,
  ShieldCheck,
  Printer,
  Download,
  Copy,
  Play,
  RotateCcw,
  Calculator,
  Home,
} from 'lucide-react';
import { GeneratedDocument, DocumentMode } from '../types';

interface HeaderNavProps {
  activeMode: DocumentMode;
  onChangeMode: (mode: DocumentMode) => void;
  activeViewTab: 'preview' | 'interactive' | 'code';
  onChangeViewTab: (tab: 'preview' | 'interactive' | 'code') => void;
  currentDoc: GeneratedDocument | null;
  onPrint: () => void;
  onDownloadHtml: () => void;
  onCopyHtml: () => void;
  onRegenerateSeed: () => void;
  isGenerating: boolean;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeMode,
  onChangeMode,
  activeViewTab,
  onChangeViewTab,
  currentDoc,
  onPrint,
  onDownloadHtml,
  onCopyHtml,
  onRegenerateSeed,
  isGenerating,
}) => {
  return (
    <header className="no-print w-full bg-white border-b border-gray-200 px-4 sm:px-6 py-2.5 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="bg-[#0056B3] p-2 rounded text-white shadow-sm flex items-center justify-center">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#0056B3]">
                Algorimath{' '}
                <span className="text-gray-400 font-medium text-xs sm:text-sm">Generator Engine</span>
              </h1>
            </div>
            <p className="text-[11px] text-gray-500 font-medium">
              Sistem Kurikulum Berjenjang Kumon &bull; Level 6A s.d. Level O &amp; X
            </p>
          </div>
        </div>

        {/* Center Mode Switcher */}
        <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200 flex-wrap gap-1">
          <button
            id="mode-tab-worksheet"
            type="button"
            onClick={() => onChangeMode('worksheet')}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeMode === 'worksheet'
                ? 'bg-[#0056B3] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            [B] Lembar Kelas
          </button>
          <button
            id="mode-tab-homework"
            type="button"
            onClick={() => onChangeMode('homework')}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeMode === 'homework'
                ? 'bg-[#0056B3] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            [C] PR Mandiri (5–10 Lbr)
          </button>
          <button
            id="mode-tab-pretest"
            type="button"
            onClick={() => onChangeMode('pretest')}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeMode === 'pretest'
                ? 'bg-[#0056B3] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            [A] Placement Test
          </button>
          <button
            id="mode-tab-ai"
            type="button"
            onClick={() => onChangeMode('ai_custom')}
            className={`px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeMode === 'ai_custom'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'text-purple-700 hover:bg-purple-50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            AI Custom Prompt
          </button>
        </div>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-2 bg-green-50 px-2.5 py-1 rounded border border-green-200">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[11px] font-semibold text-green-700 uppercase tracking-wider">
              Akses Terotentikasi
            </span>
          </div>

          {/* View Tab Switcher */}
          <div className="flex items-center bg-gray-100 p-0.5 rounded border border-gray-300 text-xs">
            <button
              id="view-tab-preview"
              onClick={() => onChangeViewTab('preview')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                activeViewTab === 'preview'
                  ? 'bg-white text-gray-900 shadow-xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pratinjau
            </button>
            <button
              id="view-tab-interactive"
              onClick={() => onChangeViewTab('interactive')}
              className={`px-2.5 py-1 rounded text-xs font-medium flex items-center gap-1 transition ${
                activeViewTab === 'interactive'
                  ? 'bg-[#0056B3] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Play className="w-3 h-3" /> Uji Siswa
            </button>
            <button
              id="view-tab-code"
              onClick={() => onChangeViewTab('code')}
              className={`px-2.5 py-1 rounded text-xs font-medium transition ${
                activeViewTab === 'code'
                  ? 'bg-gray-800 text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              HTML
            </button>
          </div>

          <button
            id="header-btn-regenerate"
            type="button"
            onClick={onRegenerateSeed}
            disabled={isGenerating}
            title="Acak Soal Baru (Varian Lain)"
            className="p-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-300 rounded text-xs font-medium transition flex items-center gap-1"
          >
            <RotateCcw className={`w-3.5 h-3.5 text-gray-600 ${isGenerating ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline text-xs">Acak Soal</span>
          </button>

          <button
            id="header-btn-print"
            type="button"
            onClick={onPrint}
            className="btn-print bg-[#0056B3] hover:bg-[#004494] text-white px-3.5 py-1.5 rounded font-semibold text-xs transition flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
