import React, { useState, useEffect } from 'react';
import { GeneratedDocument, StudentInfo } from '../types';
import { Play, Pause, RotateCcw, CheckCircle2, XCircle, Award, Clock, ArrowRight } from 'lucide-react';

interface InteractiveSolverProps {
  document: GeneratedDocument;
  studentInfo: StudentInfo;
  onUpdateStudentInfo: (info: Partial<StudentInfo>) => void;
}

export const InteractiveSolver: React.FC<InteractiveSolverProps> = ({
  document: doc,
  studentInfo,
  onUpdateStudentInfo,
}) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  // Timer State
  const [timerActive, setTimerActive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    let interval: any = null;
    if (timerActive) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStartTimer = () => {
    setTimerActive(true);
    const now = new Date();
    const timeStr = now.toTimeString().substring(0, 5);
    onUpdateStudentInfo({ startTime: timeStr });
  };

  const handlePauseTimer = () => {
    setTimerActive(false);
  };

  const handleReset = () => {
    setTimerActive(false);
    setElapsedSeconds(0);
    setUserAnswers({});
    setIsSubmitted(false);
    setScore(null);
  };

  const handleAnswerChange = (num: number, val: string) => {
    setUserAnswers((prev) => ({ ...prev, [num]: val }));
  };

  const normalizeAns = (str: string) => {
    return (str || '')
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[()]/g, '')
      .replace(/x=/g, '')
      .replace(/y=/g, '')
      .trim();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimerActive(false);
    const now = new Date();
    const endTimeStr = now.toTimeString().substring(0, 5);

    let correct = 0;
    doc.questions.forEach((q) => {
      const user = normalizeAns(userAnswers[q.number] || '');
      const expected = normalizeAns(q.answerText);
      if (user && (user === expected || expected.includes(user) || user.includes(expected))) {
        correct++;
      }
    });

    const totalQ = doc.questions.length;
    const finalScore = Math.round((correct / totalQ) * 100);
    setCorrectCount(correct);
    setScore(finalScore);
    setIsSubmitted(true);

    onUpdateStudentInfo({
      endTime: endTimeStr,
      score: `${finalScore}`,
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs space-y-4">
      {/* Top Banner & Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-gray-900 text-white rounded-lg">
        <div>
          <span className="text-[10px] text-blue-400 font-bold tracking-wider uppercase flex items-center gap-1.5">
            {doc.type === 'homework' ? '🏠 Mode PR Mandiri (Homework)' : 'Mode Latihan Interaktif Siswa'}
          </span>
          <h2 className="text-sm font-bold text-gray-100">{doc.title}</h2>
          <p className="text-[11px] text-gray-400">
            {doc.type === 'homework'
              ? `Porsi: ${doc.homeworkConfig?.dailySheets || 5} Lembar • Target Waktu: ${doc.homeworkConfig?.targetMinutes || '15–30'} Menit Sehari`
              : 'Standard Completion Time (SCT) • Format pecahan otomatis dinormalisasi'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded border font-mono text-base font-bold ${
              elapsedSeconds > 1800
                ? 'bg-red-950 text-red-400 border-red-800 animate-pulse'
                : elapsedSeconds > 1200
                ? 'bg-amber-950 text-amber-400 border-amber-800'
                : 'bg-gray-800 text-emerald-400 border-gray-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(elapsedSeconds)}</span>
          </div>

          <div className="flex items-center gap-1">
            {!timerActive ? (
              <button
                type="button"
                id="btn-timer-start"
                onClick={handleStartTimer}
                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
              >
                <Play className="w-3 h-3 fill-current" /> Mulai
              </button>
            ) : (
              <button
                type="button"
                id="btn-timer-pause"
                onClick={handlePauseTimer}
                className="px-2.5 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded text-xs font-semibold flex items-center gap-1 transition"
              >
                <Pause className="w-3 h-3" /> Jeda
              </button>
            )}

            <button
              type="button"
              id="btn-timer-reset"
              onClick={handleReset}
              className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded text-xs transition"
              title="Reset Latihan"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Result Card when Submitted */}
      {isSubmitted && score !== null && (
        <div className="p-4 bg-blue-50/70 border border-[#0056B3]/40 rounded-lg space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#0056B3] text-white rounded-lg">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#0056B3] uppercase tracking-wider">Hasil Evaluasi Belajar</div>
                <div className="text-xl font-bold text-gray-900">
                  Skor: {score} / 100
                  <span className="text-xs font-normal text-gray-600 ml-2">
                    ({correctCount} dari {doc.questions.length} benar)
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Durasi:</div>
              <div className="text-sm font-bold text-gray-800 font-mono">{formatTime(elapsedSeconds)}</div>
            </div>
          </div>

          <div className="text-xs text-gray-700 border-t border-blue-200/80 pt-2">
            <span>
              {score >= 90
                ? '🌟 SANGAT BAIK (Mastery Achieved) — Siap melanjutkan ke tingkatan berikutnya!'
                : score >= 70
                ? '👍 CUKUP BAIK — Disarankan mengulang 1x untuk meningkatkan kecepatan dan ketelitian.'
                : '📖 PERLU LATIHAN ULANG — Perhatikan kembali contoh pengerjaan bertahap di bagian atas.'}
            </span>
          </div>
        </div>
      )}

      {/* Step Example Box */}
      {doc.stepExample && (
        <div className="bg-gray-50 border border-gray-300 rounded p-3 text-xs">
          <div className="font-bold text-xs text-[#0056B3] underline mb-1">
            {doc.stepExample.title}
          </div>
          <div
            className="text-xs mb-1.5 text-gray-800"
            dangerouslySetInnerHTML={{ __html: doc.stepExample.problemHtml }}
          />
          <ol className="list-decimal list-inside space-y-0.5 text-xs text-gray-700">
            {doc.stepExample.steps.map((step, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
            ))}
          </ol>
        </div>
      )}

      {/* Questions Interactive Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {doc.questions.map((q) => {
            const userVal = userAnswers[q.number] || '';
            const isCorrect =
              isSubmitted &&
              userVal &&
              (normalizeAns(userVal) === normalizeAns(q.answerText) ||
                normalizeAns(q.answerText).includes(normalizeAns(userVal)));

            return (
              <div
                key={q.id}
                className={`p-3 rounded border transition ${
                  isSubmitted
                    ? isCorrect
                      ? 'bg-green-50/70 border-green-300'
                      : 'bg-red-50/70 border-red-300'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-bold text-xs text-gray-900">Soal ({q.number})</span>
                  {q.category && (
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">
                      {q.category}
                    </span>
                  )}
                </div>

                <div
                  className="text-xs text-gray-800 mb-2.5 min-h-[30px]"
                  dangerouslySetInnerHTML={{ __html: q.questionHtml }}
                />

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    id={`input-answer-${q.number}`}
                    value={userVal}
                    onChange={(e) => handleAnswerChange(q.number, e.target.value)}
                    placeholder="Ketik jawaban..."
                    disabled={isSubmitted}
                    className="flex-1 px-2.5 py-1 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] font-mono"
                  />

                  {isSubmitted && (
                    <div className="shrink-0">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" /> Benar
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700">
                          <XCircle className="w-3.5 h-3.5 text-red-600" /> Salah
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {isSubmitted && !isCorrect && (
                  <div className="mt-2 text-xs bg-white p-2 rounded border border-red-200 text-gray-700 space-y-0.5">
                    <div>
                      <strong className="text-gray-900">Kunci:</strong> {q.answerText}
                    </div>
                    <div
                      className="text-gray-600 text-[11px]"
                      dangerouslySetInnerHTML={{ __html: q.solutionHtml }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!isSubmitted && (
          <div className="flex justify-end pt-2">
            <button
              id="btn-submit-worksheet-answers"
              type="submit"
              className="px-5 py-2 bg-[#0056B3] hover:bg-[#004494] text-white font-semibold text-xs rounded shadow-xs transition flex items-center gap-1.5"
            >
              <span>Periksa &amp; Hitung Nilai</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </form>
    </div>
  );
};
