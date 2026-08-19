import { QuestionItem, StepExample, PlacementRubric, GeneratedDocument, StudentInfo, GradeGroup, HomeworkConfig } from '../types';
import { KUMON_LEVELS, getLevelTier } from '../data/kumonCurriculum';
import { generateStandaloneHtml } from './htmlGenerator';
import { fracHtml } from './mathHelpers';
import { generateEarlyMath } from './topicGenerators/earlyMath';
import { generatePrimaryMath } from './topicGenerators/primaryMath';
import { generateMiddleMath } from './topicGenerators/middleMath';
import { generateAdvancedMath } from './topicGenerators/advancedMath';

// -------------------------------------------------------------
// LEVEL-SPECIFIC BUILDERS FOR WORKSHEET (TIER-BASED QUESTION TARGETS)
// -------------------------------------------------------------

export function generateWorksheetData(
  levelId: string,
  topicId?: string,
  studentInfo?: Partial<StudentInfo>,
  requestedCount?: number,
  variantSeed?: number
): GeneratedDocument {
  const levelInfo = KUMON_LEVELS.find((l) => l.id === levelId) || KUMON_LEVELS[0];
  const activeTopic = levelInfo.defaultTopics.find((t) => t.id === topicId) || levelInfo.defaultTopics[0];
  const tier = getLevelTier(levelId);
  const totalQuestions = requestedCount && requestedCount > 0 ? requestedCount : tier.defaultQuestionCount;

  let stepExample: StepExample;
  let questions: QuestionItem[] = [];

  const earlyLevels = ['6A', '5A', '4A', '3A', '2A', 'A', 'B'];
  const primaryLevels = ['C', 'D', 'E', 'F'];
  const middleLevels = ['G', 'H', 'I'];

  if (earlyLevels.includes(levelId)) {
    const res = generateEarlyMath(levelId, activeTopic.id, totalQuestions);
    stepExample = res.stepExample;
    questions = res.questions;
  } else if (primaryLevels.includes(levelId)) {
    const res = generatePrimaryMath(levelId, activeTopic.id, totalQuestions);
    stepExample = res.stepExample;
    questions = res.questions;
  } else if (middleLevels.includes(levelId)) {
    const res = generateMiddleMath(levelId, activeTopic.id, totalQuestions);
    stepExample = res.stepExample;
    questions = res.questions;
  } else {
    const res = generateAdvancedMath(levelId, activeTopic.id, totalQuestions);
    stepExample = res.stepExample;
    questions = res.questions;
  }

  const doc: GeneratedDocument = {
    id: `ws-${levelId}-${Date.now()}`,
    type: 'worksheet',
    title: `Algorimath Daily Worksheet - Level ${levelId}`,
    level: levelId,
    levelName: levelInfo.name,
    gradeLabel: levelInfo.gradeLabel,
    topic: activeTopic.name,
    tierInfo: tier,
    targetSheets: tier.sheetTarget,
    questionCount: totalQuestions,
    stepExample,
    questions,
    rawHtml: '',
    createdAt: new Date().toISOString(),
  };

  doc.rawHtml = generateStandaloneHtml(doc, studentInfo);
  return doc;
}

// -------------------------------------------------------------
// PEKERJAAN RUMAH (PR) / HOMEWORK PACK BUILDER (5-10 LEMBAR / 15-30 MENIT)
// -------------------------------------------------------------

export function generateHomeworkData(
  levelId: string,
  topicId?: string,
  hwConfig?: Partial<HomeworkConfig>,
  studentInfo?: Partial<StudentInfo>,
  requestedCount?: number,
  variantSeed?: number
): GeneratedDocument {
  const baseDoc = generateWorksheetData(levelId, topicId, studentInfo, requestedCount, variantSeed);
  const tier = getLevelTier(levelId);

  const dailySheets =
    hwConfig?.dailySheets ??
    (tier.tierId === 'preschool_basic' ? 10 : tier.tierId === 'primary_mid' ? 7 : 5);
  const targetMinutes = hwConfig?.targetMinutes ?? 20;
  const dayNumber = hwConfig?.dayNumber ?? 1;
  const dayLabel = hwConfig?.dayLabel ?? `PR Hari ke-${dayNumber} (Hari Non-Kelas)`;

  const resolvedHwConfig: HomeworkConfig = {
    dayNumber,
    dayLabel,
    dailySheets,
    targetMinutes,
    targetMinutesRange: '15–30 Menit / Hari',
    totalDaysInPack: 5,
    parentSupervisionNote: 'Dikerjakan mandiri di rumah pada hari di luar jadwal kelas.',
  };

  const doc: GeneratedDocument = {
    ...baseDoc,
    id: `hw-${levelId}-d${dayNumber}-${Date.now()}`,
    type: 'homework',
    title: `Algorimath PR Mandiri - Level ${levelId} (Hari ke-${dayNumber})`,
    homeworkConfig: resolvedHwConfig,
    targetSheets: `Porsi PR: ${dailySheets} Lembar/Hari (Target: ${targetMinutes} Menit)`,
  };

  doc.rawHtml = generateStandaloneHtml(doc, studentInfo);
  return doc;
}

// -------------------------------------------------------------
// PLACEMENT TEST / PRETEST BUILDER (15-20 GRADED DIAGNOSTIC)
// -------------------------------------------------------------

export function generatePretestData(
  gradeGroup: GradeGroup,
  studentInfo?: Partial<StudentInfo>
): GeneratedDocument {
  const groupInfo =
    gradeGroup === 'sd_awal'
      ? { title: 'Pretest Diagnostik SD Awal (Level 6A s.d. Level B)', levels: ['6A', '4A', '3A', '2A', 'A', 'B'] }
      : gradeGroup === 'sd_lanjut'
      ? { title: 'Pretest Diagnostik SD Lanjut (Level C s.d. Level F)', levels: ['C', 'D', 'E', 'F'] }
      : gradeGroup === 'smp'
      ? { title: 'Pretest Diagnostik SMP (Level G s.d. Level I)', levels: ['G', 'H', 'I'] }
      : { title: 'Pretest Diagnostik SMA & Lanjut (Level J s.d. Level O)', levels: ['J', 'K', 'L', 'M', 'N', 'O'] };

  const questions: QuestionItem[] = [];

  if (gradeGroup === 'sd_awal') {
    const qConfigs = [
      { q: 'Hitung jumlah benda: 🍎 🍎 🍎 🍎 🍎 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '5', s: 'Jumlah = 5', lvl: '6A' },
      { q: 'Lengkapi: 18, 19, [ &nbsp;&nbsp;&nbsp;&nbsp; ], 21', a: '20', s: 'Angka hilang = 20', lvl: '5A' },
      { q: '6 + 1 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '7', s: '6 + 1 = 7', lvl: '4A' },
      { q: '7 + 2 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '9', s: '7 + 2 = 9', lvl: '4A' },
      { q: '5 + 4 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '9', s: '5 + 4 = 9', lvl: '3A' },
      { q: '8 + 5 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '13', s: '8 + 5 = 13', lvl: '3A' },
      { q: '9 + 7 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '16', s: '9 + 7 = 16', lvl: '2A' },
      { q: '14 - 3 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '11', s: '14 - 3 = 11', lvl: '2A' },
      { q: '15 - 8 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '7', s: '15 - 8 = 7', lvl: 'A' },
      { q: '34 + 8 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '42', s: '34 + 8 = 42', lvl: 'A' },
      { q: '52 - 6 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '46', s: '52 - 6 = 46', lvl: 'A' },
      { q: 'Penjumlahan Bersusun: 47 + 38 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '85', s: '47 + 38 = 85', lvl: 'B' },
      { q: 'Pengurangan Bersusun: 72 - 35 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '37', s: '72 - 35 = 37', lvl: 'B' },
      { q: 'Penjumlahan 3-Digit: 156 + 287 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '443', s: '156 + 287 = 443', lvl: 'B' },
      { q: 'Pengurangan 3-Digit: 504 - 168 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '336', s: '504 - 168 = 336', lvl: 'B' },
    ];

    qConfigs.forEach((c, idx) => {
      questions.push({
        id: `pt-sd-awal-${idx + 1}`,
        number: idx + 1,
        difficulty: idx <= 4 ? 'mudah' : idx <= 10 ? 'sedang' : 'menantang',
        category: `Level ${c.lvl}`,
        questionHtml: `<strong>[Level ${c.lvl}]</strong> ${c.q}`,
        answerText: c.a,
        solutionHtml: c.s,
      });
    });
  } else if (gradeGroup === 'sd_lanjut') {
    const qConfigs = [
      { q: '6 &times; 8 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '48', s: '6 &times; 8 = 48', lvl: 'C' },
      { q: '7 &times; 9 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '63', s: '7 &times; 9 = 63', lvl: 'C' },
      { q: '56 &divide; 7 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '8', s: '56 &divide; 7 = 8', lvl: 'C' },
      { q: '39 &divide; 5 = [ &nbsp;&nbsp; ] sisa [ &nbsp;&nbsp; ]', a: '7 sisa 4', s: '7 sisa 4', lvl: 'C' },
      { q: '148 &times; 24 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '3552', s: '3552', lvl: 'D' },
      { q: '468 &divide; 18 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '26', s: '26', lvl: 'D' },
      { q: `Sederhanakan: ${fracHtml(18, 24)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '3/4', s: '3/4', lvl: 'D' },
      { q: `${fracHtml(2, 5)} + ${fracHtml(1, 3)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '11/15', s: '11/15', lvl: 'E' },
      { q: `${fracHtml(5, 6)} - ${fracHtml(3, 4)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '1/12', s: '1/12', lvl: 'E' },
      { q: `2${fracHtml(1, 4)} + 1${fracHtml(2, 3)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '3 11/12 (atau 47/12)', s: '3 11/12', lvl: 'E' },
      { q: `3${fracHtml(1, 6)} - 1${fracHtml(1, 2)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '1 2/3 (atau 5/3)', s: '1 2/3', lvl: 'E' },
      { q: `${fracHtml(3, 8)} &times; ${fracHtml(4, 9)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '1/6', s: '1/6', lvl: 'F' },
      { q: `${fracHtml(5, 12)} &divide; ${fracHtml(2, 3)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '5/8', s: '5/8', lvl: 'F' },
      { q: '3.45 + 2.78 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '6.23', s: '6.23', lvl: 'F' },
      { q: `Urutan Operasi: ${fracHtml(1, 2)} + ${fracHtml(3, 4)} &times; ${fracHtml(2, 3)} = [ &nbsp;&nbsp;&nbsp;&nbsp; ]`, a: '1', s: '1', lvl: 'F' },
    ];

    qConfigs.forEach((c, idx) => {
      questions.push({
        id: `pt-sd-lanjut-${idx + 1}`,
        number: idx + 1,
        difficulty: idx <= 4 ? 'mudah' : idx <= 10 ? 'sedang' : 'menantang',
        category: `Level ${c.lvl}`,
        questionHtml: `<strong>[Level ${c.lvl}]</strong> ${c.q}`,
        answerText: c.a,
        solutionHtml: c.s,
      });
    });
  } else if (gradeGroup === 'smp') {
    const qConfigs = [
      { q: '(-7) + (-12) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '-19', s: '-19', lvl: 'G' },
      { q: '(-8) - (-15) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '7', s: '7', lvl: 'G' },
      { q: '(-4) &times; (-6) &divide; (-3) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '-8', s: '-8', lvl: 'G' },
      { q: 'Sederhanakan: 3(2x - 4) - 2(x + 5) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '4x - 22', s: '4x - 22', lvl: 'G' },
      { q: 'Selesaikan: 4x - 7 = 2x + 9 &rarr; x = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x = 8', s: 'x = 8', lvl: 'G' },
      { q: 'Selesaikan: 3(x - 2) = 5x + 4 &rarr; x = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x = -5', s: 'x = -5', lvl: 'G' },
      { q: 'SPLDV: x + y = 7 dan x - y = 3 &rarr; (x, y) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(5, 2)', s: '(5, 2)', lvl: 'H' },
      { q: 'SPLDV: 2x + 3y = 12 dan x - y = 1 &rarr; (x, y) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(3, 2)', s: '(3, 2)', lvl: 'H' },
      { q: 'Pertidaksamaan: 3x - 5 &le; 7x + 11 &rarr; x &ge; [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x >= -4', s: 'x >= -4', lvl: 'H' },
      { q: 'Faktorkan: x&sup2; - 7x + 12 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(x - 3)(x - 4)', s: '(x - 3)(x - 4)', lvl: 'I' },
      { q: 'Faktorkan: 2x&sup2; + 5x - 3 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(2x - 1)(x + 3)', s: '(2x - 1)(x + 3)', lvl: 'I' },
      { q: 'Akar Persamaan: x&sup2; - 4x - 5 = 0 &rarr; x = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x = 5 atau x = -1', s: 'x = 5 atau -1', lvl: 'I' },
      { q: 'Sederhanakan: &radic;72 + &radic;18 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '9√2', s: '6√2 + 3√2 = 9√2', lvl: 'I' },
      { q: 'Rasionalkan penyebut: 6 / &radic;3 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '2√3', s: '2√3', lvl: 'I' },
      { q: 'Segitiga siku-siku alas 6 cm, tinggi 8 cm, hipotenusa = [ &nbsp;&nbsp;&nbsp;&nbsp; ] cm', a: '10', s: '10 cm', lvl: 'I' },
    ];

    qConfigs.forEach((c, idx) => {
      questions.push({
        id: `pt-smp-${idx + 1}`,
        number: idx + 1,
        difficulty: idx <= 4 ? 'mudah' : idx <= 10 ? 'sedang' : 'menantang',
        category: `Level ${c.lvl}`,
        questionHtml: `<strong>[Level ${c.lvl}]</strong> ${c.q}`,
        answerText: c.a,
        solutionHtml: c.s,
      });
    });
  } else {
    // SMA & Advanced pretest
    const qConfigs = [
      { q: 'Faktorkan: x&sup3; - 8 = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(x - 2)(x² + 2x + 4)', s: '(x - 2)(x² + 2x + 4)', lvl: 'J' },
      { q: 'Sederhanakan: (x&sup2; - 9) / (x&sup2; + 5x + 6) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(x - 3)/(x + 2)', s: '(x - 3)/(x + 2)', lvl: 'J' },
      { q: 'Titik puncak f(x) = x&sup2; - 6x + 5 adalah [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '(3, -4)', s: '(3, -4)', lvl: 'K' },
      { q: 'Pertidaksamaan kuadrat: x&sup2; - 5x + 6 &lt; 0 &rarr; [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '2 < x < 3', s: '2 < x < 3', lvl: 'K' },
      { q: 'Nilai dari &sup2;log(16) + &sup3;log(27) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '7', s: '4 + 3 = 7', lvl: 'L' },
      { q: 'Selesaikan: 3^(2x - 1) = 27 &rarr; x = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x = 2', s: '2x - 1 = 3 -> x = 2', lvl: 'L' },
      { q: 'Nilai sin(30&deg;) + cos(60&deg;) = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '1', s: '1/2 + 1/2 = 1', lvl: 'L' },
      { q: 'Pusat & jari-jari: x&sup2; + y&sup2; - 4x + 6y - 12 = 0', a: 'Pusat (2, -3), r = 5', s: 'Pusat (2, -3), r = 5', lvl: 'M' },
      { q: 'Turunan f\'(x) dari f(x) = 4x&sup3; - 5x&sup2; + 2x adalah [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '12x² - 10x + 2', s: '12x² - 10x + 2', lvl: 'N' },
      { q: '&int; (6x&sup2; - 4x + 3) dx = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '2x³ - 2x² + 3x + C', s: '2x³ - 2x² + 3x + C', lvl: 'N' },
      { q: 'Integral Parsial: &int; x cos(x) dx = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: 'x sin(x) + cos(x) + C', s: 'x sin(x) + cos(x) + C', lvl: 'O' },
      { q: 'Determinan matriks [[3, 2], [1, 4]] = [ &nbsp;&nbsp;&nbsp;&nbsp; ]', a: '10', s: '3(4) - 2(1) = 10', lvl: 'X' },
    ];

    qConfigs.forEach((c, idx) => {
      questions.push({
        id: `pt-sma-${idx + 1}`,
        number: idx + 1,
        difficulty: idx <= 4 ? 'mudah' : idx <= 8 ? 'sedang' : 'menantang',
        category: `Level ${c.lvl}`,
        questionHtml: `<strong>[Level ${c.lvl}]</strong> ${c.q}`,
        answerText: c.a,
        solutionHtml: c.s,
      });
    });
  }

  // Diagnostic Rubric Matrix
  const diagnosticRubric: PlacementRubric[] = [
    {
      scoreRange: '0 - 4 Benar (0% - 25%)',
      recommendedLevel: gradeGroup === 'sd_awal' ? 'Level 6A / 5A' : gradeGroup === 'sd_lanjut' ? 'Level C' : gradeGroup === 'smp' ? 'Level G' : 'Level J',
      description: 'Fondasi dasar butuh penguatan dari tingkatan paling awal pada jenjang ini.',
      masterySummary: 'Perlu bimbingan intensif pada konsep berhitung dasar dan pengenalan pola.',
    },
    {
      scoreRange: '5 - 9 Benar (26% - 60%)',
      recommendedLevel: gradeGroup === 'sd_awal' ? 'Level 4A / 3A' : gradeGroup === 'sd_lanjut' ? 'Level D' : gradeGroup === 'smp' ? 'Level H' : 'Level L',
      description: 'Memahami konsep dasar namun butuh peningkatan kecepatan dan ketelitian pada operasi menengah.',
      masterySummary: 'Disarankan mulai dari level pertengahan agar daya tahan belajar meningkat pesat.',
    },
    {
      scoreRange: '10 - 13 Benar (61% - 85%)',
      recommendedLevel: gradeGroup === 'sd_awal' ? 'Level 2A / A' : gradeGroup === 'sd_lanjut' ? 'Level E / F' : gradeGroup === 'smp' ? 'Level I' : 'Level N',
      description: 'Penguasaan materi baik, siap memasuki tingkatan analitis dan operasi aljabar/kalkulus lanjut.',
      masterySummary: 'Kemandirian belajar tinggi, dapat langsung dilatih pada soal-soal tingkat lanjut.',
    },
    {
      scoreRange: '14 - 15+ Benar (86% - 100%)',
      recommendedLevel: gradeGroup === 'sd_awal' ? 'Level B / C (Lompat Jenjang)' : gradeGroup === 'sd_lanjut' ? 'Level G (Masuk SMP)' : gradeGroup === 'smp' ? 'Level J (Masuk SMA)' : 'Level O / X (Advanced Calculus)',
      description: 'LULUS SEMPURNA. Siswa sangat mahir dan dapat langsung dipromosikan ke jenjang di atasnya.',
      masterySummary: 'Telah mencapai tingkat kemahiran penuh (mastery level).',
    },
  ];

  const doc: GeneratedDocument = {
    id: `pt-${gradeGroup}-${Date.now()}`,
    type: 'pretest',
    title: `Algorimath Diagnostic Placement Test - ${groupInfo.title}`,
    level: gradeGroup.toUpperCase(),
    levelName: groupInfo.title,
    gradeLabel: gradeGroup,
    topic: 'Tes Penempatan & Diagnostik Level Siswa',
    questions,
    diagnosticRubric,
    rawHtml: '',
    createdAt: new Date().toISOString(),
  };

  doc.rawHtml = generateStandaloneHtml(doc, studentInfo);
  return doc;
}
