import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ChapterId,
  DefenseSessionRecord,
  LearningProgress,
  PageId,
  TopicArea,
} from './types/thesis';
import {
  computeLearningAnalytics,
  createInitialProgress,
} from './utils/statistics';
import { FLASHCARDS, MULTIPLE_CHOICE_BANK } from './data/recallBank';
import { Layout } from './components/Layout';
import { HomeView } from './components/HomeView';
import { OverviewView } from './components/OverviewView';
import { ChaptersView } from './components/ChaptersView';
import { MetabodyExplorer } from './components/MetabodyExplorer';
import { ActiveRecallView } from './components/ActiveRecallView';
import { MockDefenseView } from './components/MockDefenseView';
import { TutorView } from './components/TutorView';
import { AnalyticsView } from './components/AnalyticsView';

const STORAGE_KEY = 'thesis_academy_progress_v1';

function loadSavedProgress(): LearningProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...createInitialProgress(),
      ...parsed,
    };
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeChapter, setActiveChapter] = useState<ChapterId>('bab1');
  const [progress, setProgress] = useState<LearningProgress>(loadSavedProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const analytics = useMemo(
    () =>
      computeLearningAnalytics(
        progress,
        FLASHCARDS.length,
        MULTIPLE_CHOICE_BANK.length
      ),
    [progress]
  );

  const logActivity = useCallback(
    (label: string, page: PageId, detail: string) => {
      const entry = {
        id: `act-${Date.now()}`,
        label,
        page,
        detail,
        timestamp: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        lastActivity: entry,
        recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
      }));
    },
    []
  );

  const handleNavigate = useCallback((page: PageId, chapter?: ChapterId) => {
    setActivePage(page);
    if (chapter) {
      setActiveChapter(chapter);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleChapterComplete = useCallback((chapter: ChapterId) => {
    setProgress((prev) => {
      const exists = prev.completedChapters.includes(chapter);
      const completedChapters = exists
        ? prev.completedChapters.filter((c) => c !== chapter)
        : [...prev.completedChapters, chapter];
      const entry = {
        id: `act-${Date.now()}`,
        label: `Modul ${chapter.toUpperCase()}`,
        page: 'chapters' as PageId,
        detail: exists ? 'Ditandai belum selesai' : 'Diselesaikan',
        timestamp: new Date().toISOString(),
      };
      return {
        ...prev,
        completedChapters,
        lastActivity: entry,
        recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
      };
    });
  }, []);

  const handleMarkOrganExplored = useCallback((organId: string, label: string) => {
    setProgress((prev) => {
      if (prev.exploredOrgans.includes(organId)) return prev;
      const entry = {
        id: `act-${Date.now()}`,
        label: 'METABODY Explorer',
        page: 'metabody' as PageId,
        detail: `Mengeksplorasi ${label}`,
        timestamp: new Date().toISOString(),
      };
      return {
        ...prev,
        exploredOrgans: [...prev.exploredOrgans, organId],
        lastActivity: entry,
        recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
      };
    });
  }, []);

  const handleSetFlashcardStatus = useCallback(
    (id: string, status: 'mastered' | 'review') => {
      setProgress((prev) => {
        const entry = {
          id: `act-${Date.now()}`,
          label: 'Active Recall · Flashcards',
          page: 'recall' as PageId,
          detail: status === 'mastered' ? 'Menandai kartu dipahami' : 'Menandai kartu perlu diulang',
          timestamp: new Date().toISOString(),
        };
        return {
          ...prev,
          flashcardStatus: { ...prev.flashcardStatus, [id]: status },
          lastActivity: entry,
          recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
        };
      });
    },
    []
  );

  const handleRecordQuizAttempt = useCallback(
    (
      questionId: string,
      topic: TopicArea,
      selectedIndex: number,
      correctIndex: number
    ) => {
      const isCorrect = selectedIndex === correctIndex;
      setProgress((prev) => {
        const entry = {
          id: `act-${Date.now()}`,
          label: 'Active Recall · Kuis',
          page: 'recall' as PageId,
          detail: `${topic} (${isCorrect ? 'Benar' : 'Perlu perbaikan'})`,
          timestamp: new Date().toISOString(),
        };
        return {
          ...prev,
          quizAttempts: {
            ...prev.quizAttempts,
            [questionId]: {
              questionId,
              topic,
              selectedIndex,
              correctIndex,
              isCorrect,
              timestamp: new Date().toISOString(),
            },
          },
          lastActivity: entry,
          recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
        };
      });
    },
    []
  );

  const handleCompleteFillBlank = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      fillBlankCompleted: { ...prev.fillBlankCompleted, [id]: true },
    }));
  }, []);

  const handleRecordExplainScore = useCallback((id: string, score: number) => {
    setProgress((prev) => {
      const entry = {
        id: `act-${Date.now()}`,
        label: 'Active Recall · Uraian',
        page: 'recall' as PageId,
        detail: `Skor evaluasi ${score}/100`,
        timestamp: new Date().toISOString(),
      };
      return {
        ...prev,
        explainScores: { ...prev.explainScores, [id]: score },
        lastActivity: entry,
        recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
      };
    });
  }, []);

  const handleCompleteCaseStudy = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      caseStudyCompleted: { ...prev.caseStudyCompleted, [id]: true },
    }));
  }, []);

  const handleCompleteWhyMethod = useCallback((id: string, isCorrect: boolean) => {
    if (!isCorrect) return;
    setProgress((prev) => ({
      ...prev,
      whyMethodCompleted: { ...prev.whyMethodCompleted, [id]: true },
    }));
  }, []);

  const handleCompleteStatsPractice = useCallback((id: string, isCorrect: boolean) => {
    if (!isCorrect) return;
    setProgress((prev) => ({
      ...prev,
      statsPracticeCompleted: { ...prev.statsPracticeCompleted, [id]: true },
    }));
  }, []);

  const handleRecordDefenseSession = useCallback((record: DefenseSessionRecord) => {
    setProgress((prev) => {
      const entry = {
        id: `act-${Date.now()}`,
        label: 'Mock Defense Simulator',
        page: 'defense' as PageId,
        detail: `Skor ${record.score}/100 · ${record.topic}`,
        timestamp: new Date().toISOString(),
      };
      return {
        ...prev,
        defenseHistory: [record, ...prev.defenseHistory].slice(0, 30),
        lastActivity: entry,
        recentActivities: [entry, ...prev.recentActivities].slice(0, 15),
      };
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <Layout
      activePage={activePage}
      onNavigate={(page) => handleNavigate(page)}
      analytics={analytics}
    >
      {activePage === 'home' && (
        <HomeView
          progress={progress}
          analytics={analytics}
          onNavigate={handleNavigate}
        />
      )}

      {activePage === 'overview' && (
        <OverviewView
          onNavigate={handleNavigate}
          onLogActivity={logActivity}
        />
      )}

      {activePage === 'chapters' && (
        <ChaptersView
          activeChapter={activeChapter}
          onSelectChapter={(ch) => {
            setActiveChapter(ch);
            logActivity(`Modul ${ch.toUpperCase()}`, 'chapters', `Membuka ${ch.toUpperCase()}`);
          }}
          progress={progress}
          onToggleChapterComplete={handleToggleChapterComplete}
          onCompleteWhyMethod={handleCompleteWhyMethod}
          onCompleteStatsPractice={handleCompleteStatsPractice}
          onNavigate={(page) => handleNavigate(page)}
        />
      )}

      {activePage === 'metabody' && (
        <MetabodyExplorer
          exploredOrgans={progress.exploredOrgans}
          onMarkOrganExplored={handleMarkOrganExplored}
        />
      )}

      {activePage === 'recall' && (
        <ActiveRecallView
          progress={progress}
          onSetFlashcardStatus={handleSetFlashcardStatus}
          onRecordQuizAttempt={handleRecordQuizAttempt}
          onCompleteFillBlank={handleCompleteFillBlank}
          onRecordExplainScore={handleRecordExplainScore}
          onCompleteCaseStudy={handleCompleteCaseStudy}
        />
      )}

      {activePage === 'defense' && (
        <MockDefenseView
          defenseHistory={progress.defenseHistory}
          onRecordDefenseSession={handleRecordDefenseSession}
        />
      )}

      {activePage === 'tutor' && (
        <TutorView
          onLogActivity={(label, detail) => logActivity(label, 'tutor', detail)}
        />
      )}

      {activePage === 'analytics' && (
        <AnalyticsView
          progress={progress}
          analytics={analytics}
          onNavigate={handleNavigate}
          onResetProgress={handleResetProgress}
        />
      )}
    </Layout>
  );
}
