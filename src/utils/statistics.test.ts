import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerThesisQuery,
  calculateClassNGain,
  calculateEffectSizeR,
  calculateNGain,
  computeDatasetMetrics,
  computeLearningAnalytics,
  createInitialProgress,
  evaluateOpenResponse,
  interpretEffectSize,
  interpretNGain,
} from './statistics';
import { BETA_STUDENTS_DATA } from '../data/thesisCore';
import { TUTOR_KNOWLEDGE_BASE } from '../data/tutorKnowledge';

test('verify 27-student raw dataset matches every exact thesis statistic in BAB IV', () => {
  const metrics = computeDatasetMetrics(BETA_STUDENTS_DATA);

  // Tabel 4.8: N=27, Mean Pretest=81.11, Mean Posttest=90.00, diff=8.89
  assert.equal(metrics.nTotal, 27);
  assert.equal(metrics.nAnalyzed, 24);
  assert.equal(metrics.excludedCeilingCount, 3);
  assert.equal(metrics.meanPre, 81.11);
  assert.equal(metrics.meanPost, 90.0);
  assert.equal(metrics.meanDiff, 8.89);

  // Ketuntasan KKM 75: 23 (85.19%) -> 26 (96.30%)
  assert.equal(metrics.masteryKKM.preCount, 23);
  assert.equal(metrics.masteryKKM.prePercent, 85.19);
  assert.equal(metrics.masteryKKM.postCount, 26);
  assert.equal(metrics.masteryKKM.postPercent, 96.3);

  // Tabel 4.10 Wilcoxon Ranks (n=24): Positive=23, Negative=0, Ties=1
  assert.equal(metrics.wilcoxonRanks.positive, 23);
  assert.equal(metrics.wilcoxonRanks.negative, 0);
  assert.equal(metrics.wilcoxonRanks.ties, 1);

  // BAB IV hal. 60–61: Individual N-Gain mean = 0.52 (Sedang); Class Hake N-Gain = 0.47 (Sedang)
  assert.equal(metrics.meanIndividualNGain, 0.52);
  assert.equal(metrics.classHakeNGain, 0.47);

  // Tabel 4.12 Distribusi Kategori N-Gain (n=24): Tinggi=8, Sedang=10, Rendah=6
  assert.equal(metrics.distribution.high, 8);
  assert.equal(metrics.distribution.medium, 10);
  assert.equal(metrics.distribution.low, 6);
});

test('N-Gain calculator handles normal cases and ceiling-effect pretest=100 edge case', () => {
  const highCase = calculateNGain(80, 95);
  assert.equal(highCase.valid, true);
  assert.equal(highCase.nGain, 0.75);
  assert.equal(highCase.category, 'Tinggi');

  const medCase = calculateNGain(80, 90);
  assert.equal(medCase.valid, true);
  assert.equal(medCase.nGain, 0.5);
  assert.equal(medCase.category, 'Sedang');

  const lowCase = calculateNGain(70, 75);
  assert.equal(lowCase.valid, true);
  assert.equal(Number((lowCase.nGain ?? 0).toFixed(2)), 0.17);
  assert.equal(lowCase.category, 'Rendah');

  const ceilingCase = calculateNGain(100, 100);
  assert.equal(ceilingCase.valid, false);
  assert.equal(ceilingCase.denominator, 0);
  assert.equal(ceilingCase.nGain, null);
  assert.equal(ceilingCase.category, 'Tidak Terdefinisi (Efek Plafon)');

  assert.equal(Number(calculateClassNGain(81.11, 90.0).toFixed(2)), 0.47);
  assert.equal(interpretNGain(0.7), 'Tinggi');
  assert.equal(interpretNGain(0.52), 'Sedang');
  assert.equal(interpretNGain(0.29), 'Rendah');
});

test('Effect size r calculation matches Fritz et al. (2012) on BAB IV hal. 60', () => {
  const r = calculateEffectSizeR(-4.247, 48);
  assert.equal(r, 0.61);
  assert.equal(interpretEffectSize(r), 'Besar');
  assert.equal(interpretEffectSize(0.35), 'Sedang');
  assert.equal(interpretEffectSize(0.15), 'Kecil');
});

test('evaluateOpenResponse scores concept coverage and logical reasoning accurately', () => {
  const rules = [
    { label: '3 siswa pretest 100', keywords: ['3', 'tiga', '100'] },
    { label: 'Penyebut nol', keywords: ['penyebut', 'nol', '0'] },
    { label: 'Efek plafon', keywords: ['plafon', 'ceiling', 'ruang peningkatan'] },
  ];

  const strong = evaluateOpenResponse(
    'Karena 3 siswa sudah memperoleh nilai pretest 100, maka tidak ada ruang peningkatan (efek plafon) sehingga penyebut rumus N-Gain bernilai nol dan analisis dilakukan pada 24 data.',
    rules
  );
  assert.ok(strong.score >= 85);
  assert.equal(strong.matchedConcepts.length, 3);
  assert.equal(strong.missingConcepts.length, 0);
  assert.equal(strong.hasLogicalConnector, true);

  const empty = evaluateOpenResponse('', rules);
  assert.equal(empty.score, 0);
  assert.equal(empty.missingConcepts.length, 3);
});

test('computeLearningAnalytics reflects genuine user activity and zero-initialized state', () => {
  const fresh = createInitialProgress();
  const freshStats = computeLearningAnalytics(fresh, 22, 16);
  assert.equal(freshStats.overallProgress, 0);
  assert.equal(freshStats.completedModulesCount, 0);
  assert.equal(freshStats.averageQuizScore, null);
  assert.equal(freshStats.weakTopics.length, 0);

  const active = {
    ...fresh,
    completedChapters: ['bab1', 'bab3'] as ('bab1' | 'bab3')[],
    exploredOrgans: ['ginjal', 'kulit'],
    quizAttempts: {
      'mcq-9': {
        questionId: 'mcq-9',
        topic: 'BAB IV — Analisis Statistik' as const,
        selectedIndex: 0,
        correctIndex: 2,
        isCorrect: false,
        timestamp: '2026-12-10T10:00:00Z',
      },
      'mcq-1': {
        questionId: 'mcq-1',
        topic: 'BAB I — Pendahuluan' as const,
        selectedIndex: 2,
        correctIndex: 2,
        isCorrect: true,
        timestamp: '2026-12-10T10:01:00Z',
      },
    },
  };

  const activeStats = computeLearningAnalytics(active, 22, 16);
  assert.ok(activeStats.overallProgress > 0);
  assert.equal(activeStats.completedModulesCount, 2);
  assert.equal(activeStats.averageQuizScore, 50);
  assert.equal(activeStats.weakTopics.length, 1);
  assert.equal(activeStats.weakTopics[0].topic, 'BAB IV — Analisis Statistik');
});

test('answerThesisQuery retrieves grounded thesis answers and flags out-of-scope queries honestly', () => {
  const hit = answerThesisQuery('Kenapa jumlah data analisis 24 bukan 27?', TUTOR_KNOWLEDGE_BASE);
  assert.equal(hit.matched, true);
  assert.match(hit.factFromThesis, /APA, KA1, MSM/);

  const miss = answerThesisQuery('Berapa harga saham perusahaan teknologi hari ini?', TUTOR_KNOWLEDGE_BASE);
  assert.equal(miss.matched, false);
  assert.equal(miss.isNotExplicit, true);
  assert.match(miss.factFromThesis, /Tidak dijelaskan secara eksplisit dalam skripsi/);
});
