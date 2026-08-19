export type GradeGroup = 'sd_awal' | 'sd_lanjut' | 'smp' | 'sma' | 'advanced';

export type LevelTierId = 'preschool_basic' | 'primary_mid' | 'upper_advanced';

export type DocumentMode = 'worksheet' | 'homework' | 'pretest' | 'ai_custom';

export interface LevelTierConfig {
  tierId: LevelTierId;
  name: string;
  levels: string[];
  sheetTarget: string;
  questionTarget: string;
  characteristics: string;
  defaultQuestionCount: number;
  questionCountOptions: number[];
  recommendedSheets: string;
}

export interface HomeworkConfig {
  dayNumber: number; // 1 to 5
  dayLabel: string; // e.g. "PR Hari ke-1 (Senin / Hari Non-Kelas)"
  dailySheets: number; // 5 - 10 lembar
  targetMinutes: number; // 15 - 30 menit
  targetMinutesRange: string; // "15–30 Menit / Hari"
  totalDaysInPack?: number;
  parentSupervisionNote?: string;
}

export interface KumonLevelInfo {
  id: string; // e.g. "6A", "5A", ..., "A", "B", ..., "O", "X"
  name: string;
  gradeGroup: GradeGroup;
  tierId: LevelTierId;
  gradeLabel: string; // e.g. "TK - SD Kelas 1"
  description: string;
  learningGoal: string;
  defaultTopics: {
    id: string;
    name: string;
    description: string;
  }[];
}

export interface QuestionItem {
  id: string;
  number: number;
  questionHtml: string;
  answerText: string;
  solutionHtml: string;
  difficulty: 'mudah' | 'sedang' | 'menantang' | 'sulit';
  category?: string;
}

export interface StepExample {
  title: string;
  problemHtml: string;
  steps: string[];
  note?: string;
}

export interface PlacementRubric {
  scoreRange: string;
  recommendedLevel: string;
  description: string;
  masterySummary: string;
}

export interface GeneratedDocument {
  id: string;
  type: 'worksheet' | 'homework' | 'pretest';
  title: string;
  level: string;
  levelName: string;
  gradeLabel: string;
  topic: string;
  tierInfo?: LevelTierConfig;
  targetSheets?: string;
  questionCount?: number;
  homeworkConfig?: HomeworkConfig;
  stepExample?: StepExample;
  questions: QuestionItem[];
  diagnosticRubric?: PlacementRubric[];
  rawHtml: string;
  createdAt: string;
}

export interface StudentInfo {
  name: string;
  date: string;
  startTime: string;
  endTime: string;
  score: string;
  parentSignature?: string;
}
