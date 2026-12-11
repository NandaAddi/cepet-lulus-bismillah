export type PageId =
  | 'home'
  | 'overview'
  | 'chapters'
  | 'metabody'
  | 'recall'
  | 'defense'
  | 'tutor'
  | 'analytics';

export type ChapterId = 'bab1' | 'bab2' | 'bab3' | 'bab4' | 'bab5';

export type TopicArea =
  | 'BAB I — Pendahuluan'
  | 'BAB II — Landasan Teori'
  | 'BAB III — Metodologi & Alessi-Trollip'
  | 'BAB IV — Produk & Validasi'
  | 'BAB IV — Analisis Statistik'
  | 'BAB V — Penutup & Keterbatasan'
  | 'METABODY — Sistem Ekskresi';

export interface StudentScoreRow {
  no: number;
  code: string;
  kkm: number;
  pretest: number;
  posttest: number;
}

export interface NGainResult {
  valid: boolean;
  pretest: number;
  posttest: number;
  numerator: number;
  denominator: number;
  nGain: number | null;
  category: 'Tinggi' | 'Sedang' | 'Rendah' | 'Tidak Terdefinisi (Efek Plafon)';
  explanation: string;
}

export interface QuizAttempt {
  questionId: string;
  topic: TopicArea;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  timestamp: string;
}

export interface DefenseSessionRecord {
  id: string;
  questionId: string;
  examinerId: 'theoretical' | 'methodology' | 'critical';
  mode: 'practice' | 'exam' | 'rapid';
  question: string;
  userAnswer: string;
  score: number;
  matchedConcepts: string[];
  missingConcepts: string[];
  topic: TopicArea;
  timestamp: string;
}

export interface ActivityLogItem {
  id: string;
  label: string;
  page: PageId;
  detail: string;
  timestamp: string;
}

export interface LearningProgress {
  completedChapters: ChapterId[];
  visitedSections: string[];
  exploredOrgans: string[];
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  quizAttempts: Record<string, QuizAttempt>;
  fillBlankCompleted: Record<string, boolean>;
  caseStudyCompleted: Record<string, boolean>;
  explainScores: Record<string, number>;
  statsPracticeCompleted: Record<string, boolean>;
  whyMethodCompleted: Record<string, boolean>;
  defenseHistory: DefenseSessionRecord[];
  lastActivity: ActivityLogItem | null;
  recentActivities: ActivityLogItem[];
}

export interface AnalyticsSummary {
  overallProgress: number;
  completedModulesCount: number;
  totalModulesCount: number;
  averageQuizScore: number | null;
  totalQuizAnswered: number;
  totalQuizCorrect: number;
  flashcardsMastered: number;
  flashcardsReview: number;
  defenseAverageScore: number | null;
  defenseSessionsCount: number;
  weakTopics: Array<{
    topic: TopicArea;
    errorCount: number;
    recommendation: string;
    targetPage: PageId;
    targetChapter?: ChapterId;
  }>;
  recommendations: string[];
}

export interface EvaluationResult {
  score: number;
  level: 'Sangat Siap' | 'Cukup Kuat' | 'Perlu Pendalaman' | 'Belum Memadai';
  matchedConcepts: string[];
  missingConcepts: string[];
  hasLogicalConnector: boolean;
  wordCount: number;
  feedbackSummary: string;
}

export interface TutorEntry {
  id: string;
  title: string;
  topic: TopicArea;
  citation: string;
  keywords: string[];
  factFromThesis: string;
  simpleExplanation: string;
  defenseTip: string;
  followUps: string[];
}

export interface TutorResponse {
  matched: boolean;
  title: string;
  citation: string;
  topic: TopicArea | 'Umum';
  factFromThesis: string;
  simpleExplanation: string;
  defenseTip: string;
  followUps: string[];
  isNotExplicit?: boolean;
}
