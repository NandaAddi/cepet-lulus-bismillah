import type {
  AnalyticsSummary,
  ChapterId,
  EvaluationResult,
  LearningProgress,
  NGainResult,
  PageId,
  StudentScoreRow,
  TopicArea,
  TutorEntry,
  TutorResponse,
} from '../types/thesis';

export const TOTAL_MODULES = 5;
export const TOTAL_ORGANS = 4;

export function createInitialProgress(): LearningProgress {
  return {
    completedChapters: [],
    visitedSections: [],
    exploredOrgans: [],
    flashcardStatus: {},
    quizAttempts: {},
    fillBlankCompleted: {},
    caseStudyCompleted: {},
    explainScores: {},
    statsPracticeCompleted: {},
    whyMethodCompleted: {},
    defenseHistory: [],
    lastActivity: null,
    recentActivities: [],
  };
}

/**
 * Menghitung N-Gain individual berdasarkan adaptasi Hake (1998) pada BAB III hal. 39:
 * g = (Skor posttest - Skor pretest) / (Skor maksimum - Skor pretest)
 */
export function calculateNGain(
  pretest: number,
  posttest: number,
  maxScore = 100
): NGainResult {
  const safePre = Math.max(0, Math.min(maxScore, pretest));
  const safePost = Math.max(0, Math.min(maxScore, posttest));
  const numerator = Number((safePost - safePre).toFixed(4));
  const denominator = Number((maxScore - safePre).toFixed(4));

  if (denominator <= 0) {
    return {
      valid: false,
      pretest: safePre,
      posttest: safePost,
      numerator,
      denominator: 0,
      nGain: null,
      category: 'Tidak Terdefinisi (Efek Plafon)',
      explanation:
        'Penyebut (100 − pretest) bernilai 0 karena skor pretest sudah mencapai batas maksimum (100). Sebagaimana dijelaskan pada BAB III hal. 39 dan BAB IV hal. 60–61, peserta didik dengan skor pretest 100 tidak disertakan dalam perhitungan N-Gain individual karena tidak memiliki ruang peningkatan (ceiling effect).',
    };
  }

  const raw = numerator / denominator;
  const nGain = Number(raw.toFixed(4));
  const category = interpretNGain(nGain);

  let explanation = '';
  if (category === 'Tinggi') {
    explanation = `Nilai N-Gain ${nGain.toFixed(2)} memenuhi kriteria g ≥ 0,70 (Kategori Tinggi menurut Hake, 1998). Artinya, peserta didik berhasil menutup ${(nGain * 100).toFixed(1)}% dari seluruh ruang peningkatan yang masih tersisa (${denominator} poin).`;
  } else if (category === 'Sedang') {
    explanation = `Nilai N-Gain ${nGain.toFixed(2)} berada pada rentang 0,30 ≤ g < 0,70 (Kategori Sedang menurut Hake, 1998). Artinya, peserta didik menutup ${(nGain * 100).toFixed(1)}% dari ruang peningkatan maksimum yang tersedia (${denominator} poin), dan sudah memenuhi kriteria efektivitas penelitian (g ≥ 0,30).`;
  } else {
    explanation = `Nilai N-Gain ${nGain.toFixed(2)} berada pada rentang g < 0,30 (Kategori Rendah menurut Hake, 1998). Peningkatan aktual (${numerator} poin) masih kecil dibandingkan ruang peningkatan yang tersedia (${denominator} poin).`;
  }

  return {
    valid: true,
    pretest: safePre,
    posttest: safePost,
    numerator,
    denominator,
    nGain,
    category,
    explanation,
  };
}

export function interpretNGain(g: number): 'Tinggi' | 'Sedang' | 'Rendah' {
  if (g >= 0.7) return 'Tinggi';
  if (g >= 0.3) return 'Sedang';
  return 'Rendah';
}

/**
 * N-Gain berdasarkan rumus asli Hake (1998) menggunakan rata-rata kelas:
 * <g> = (<Posttest> - <Pretest>) / (100 - <Pretest>)
 */
export function calculateClassNGain(
  meanPretest: number,
  meanPosttest: number,
  maxScore = 100
): number {
  const denom = maxScore - meanPretest;
  if (denom <= 0) return 0;
  return Number(((meanPosttest - meanPretest) / denom).toFixed(4));
}

/**
 * Menghitung statistik agregat dari data mentah 27 peserta didik (Tabel 4.7)
 */
export function computeDatasetMetrics(rows: StudentScoreRow[]) {
  const nTotal = rows.length;
  const meanPre = rows.reduce((s, r) => s + r.pretest, 0) / nTotal;
  const meanPost = rows.reduce((s, r) => s + r.posttest, 0) / nTotal;

  const eligible = rows.filter((r) => r.pretest < 100);
  const excludedCeiling = rows.filter((r) => r.pretest === 100);

  const individualGains = eligible.map((r) => {
    const res = calculateNGain(r.pretest, r.posttest);
    return {
      ...r,
      nGain: res.nGain ?? 0,
      category: res.category,
    };
  });

  const meanIndividualNGain =
    individualGains.reduce((s, g) => s + g.nGain, 0) / individualGains.length;

  const highCount = individualGains.filter((g) => g.nGain >= 0.7).length;
  const mediumCount = individualGains.filter(
    (g) => g.nGain >= 0.3 && g.nGain < 0.7
  ).length;
  const lowCount = individualGains.filter((g) => g.nGain < 0.3).length;

  const passedPre = rows.filter((r) => r.pretest >= r.kkm).length;
  const passedPost = rows.filter((r) => r.posttest >= r.kkm).length;

  const positiveCount = eligible.filter((r) => r.posttest > r.pretest).length;
  const negativeCount = eligible.filter((r) => r.posttest < r.pretest).length;
  const tiesCount = eligible.filter((r) => r.posttest === r.pretest).length;

  return {
    nTotal,
    nAnalyzed: eligible.length,
    excludedCeilingCount: excludedCeiling.length,
    meanPre: Number(meanPre.toFixed(2)),
    meanPost: Number(meanPost.toFixed(2)),
    meanDiff: Number((meanPost - meanPre).toFixed(2)),
    meanIndividualNGain: Number(meanIndividualNGain.toFixed(2)),
    classHakeNGain: Number(calculateClassNGain(meanPre, meanPost).toFixed(2)),
    distribution: {
      high: highCount,
      medium: mediumCount,
      low: lowCount,
    },
    masteryKKM: {
      preCount: passedPre,
      prePercent: Number(((passedPre / nTotal) * 100).toFixed(2)),
      postCount: passedPost,
      postPercent: Number(((passedPost / nTotal) * 100).toFixed(2)),
    },
    wilcoxonRanks: {
      positive: positiveCount,
      negative: negativeCount,
      ties: tiesCount,
    },
    individualGains,
  };
}

/**
 * Effect Size r menurut Fritz, dkk. (2012) pada BAB III hal. 39 & BAB IV hal. 60:
 * r = |Z| / sqrt(N), dengan N = jumlah seluruh observasi pretest + posttest (2 * n)
 */
export function calculateEffectSizeR(zValue: number, totalObservations: number): number {
  if (totalObservations <= 0) return 0;
  return Number((Math.abs(zValue) / Math.sqrt(totalObservations)).toFixed(2));
}

export function interpretEffectSize(r: number): 'Besar' | 'Sedang' | 'Kecil' | 'Sangat Kecil' {
  if (r >= 0.5) return 'Besar';
  if (r >= 0.3) return 'Sedang';
  if (r >= 0.1) return 'Kecil';
  return 'Sangat Kecil';
}

export interface ConceptRule {
  label: string;
  keywords: string[];
}

const LOGICAL_CONNECTORS = [
  'karena',
  'sehingga',
  'akibatnya',
  'maka',
  'oleh karena itu',
  'sebab',
  'berdasarkan',
  'dibandingkan',
  'sedangkan',
  'namun',
  'meskipun',
  'menunjukkan',
  'artinya',
  'tujuannya',
  'agar',
];

/**
 * Evaluasi jawaban terbuka (Explain in Your Own Words & Mock Defense)
 * berdasarkan kelengkapan konsep, ketepatan istilah, dan penalaran logis.
 */
export function evaluateOpenResponse(
  answer: string,
  requiredConcepts: ConceptRule[]
): EvaluationResult {
  const normalized = answer.toLowerCase().trim();
  const words = normalized.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const matchedConcepts: string[] = [];
  const missingConcepts: string[] = [];

  for (const concept of requiredConcepts) {
    const found = concept.keywords.some((kw) =>
      normalized.includes(kw.toLowerCase())
    );
    if (found) {
      matchedConcepts.push(concept.label);
    } else {
      missingConcepts.push(concept.label);
    }
  }

  const hasLogicalConnector = LOGICAL_CONNECTORS.some((conn) =>
    normalized.includes(conn)
  );

  const conceptRatio =
    requiredConcepts.length > 0
      ? matchedConcepts.length / requiredConcepts.length
      : 0;

  // Bobot: 75% kelengkapan konsep & istilah, 15% konektor argumentasi logis, 10% kecukupan elaborasi
  const conceptPoints = conceptRatio * 75;
  const logicPoints = hasLogicalConnector && wordCount >= 8 ? 15 : hasLogicalConnector ? 8 : 0;
  const elaborationPoints =
    wordCount >= 25 ? 10 : wordCount >= 14 ? 7 : wordCount >= 6 ? 4 : 0;

  const score =
    wordCount === 0
      ? 0
      : Math.min(100, Math.round(conceptPoints + logicPoints + elaborationPoints));

  let level: EvaluationResult['level'];
  if (score >= 80) level = 'Sangat Siap';
  else if (score >= 60) level = 'Cukup Kuat';
  else if (score >= 35) level = 'Perlu Pendalaman';
  else level = 'Belum Memadai';

  let feedbackSummary = '';
  if (wordCount === 0) {
    feedbackSummary = 'Belum ada jawaban yang dimasukkan.';
  } else if (level === 'Sangat Siap') {
    feedbackSummary =
      'Argumentasi Anda sudah mencakup konsep kunci skripsi dengan penalaran yang runtut. Pertahankan presisi istilah dan rujukan angka saat menjawab penguji.';
  } else if (level === 'Cukup Kuat') {
    feedbackSummary =
      'Inti konsep sudah tertangkap, namun masih ada beberapa elemen pendukung atau bukti spesifik dari skripsi yang perlu ditambahkan agar jawaban tidak mudah dipatahkan penguji.';
  } else if (level === 'Perlu Pendalaman') {
    feedbackSummary =
      'Jawaban masih terlalu umum. Perkuat dengan istilah akademik yang tepat, hubungan sebab-akibat, serta fakta/angka dari skripsi Anda.';
  } else {
    feedbackSummary =
      'Jawaban belum menyentuh konsep utama yang diujikan. Pelajari kembali poin-poin yang kurang di bawah ini dan bandingkan dengan contoh jawaban ideal.';
  }

  return {
    score,
    level,
    matchedConcepts,
    missingConcepts,
    hasLogicalConnector,
    wordCount,
    feedbackSummary,
  };
}

const TOPIC_ROUTING: Record<
  TopicArea,
  { page: PageId; chapter?: ChapterId; advice: string }
> = {
  'BAB I — Pendahuluan': {
    page: 'chapters',
    chapter: 'bab1',
    advice:
      'Tinjau ulang alur kesenjangan kondisi ideal vs aktual (PISA 2022, studi pendahuluan SMPN 25 Malang) dan 4 kebaruan pada BAB I.',
  },
  'BAB II — Landasan Teori': {
    page: 'chapters',
    chapter: 'bab2',
    advice:
      'Perdalam kaitan teori Piaget (disequilibrium), Mayer (CTML), POE (White & Gunstone), serta 7 indikator C2 Anderson & Krathwohl di BAB II.',
  },
  'BAB III — Metodologi & Alessi-Trollip': {
    page: 'chapters',
    chapter: 'bab3',
    advice:
      'Pelajari kembali 3 tahap & 3 atribut Alessi & Trollip serta alasan pemilihan desain One-Group Pretest-Posttest dan instrumen di BAB III.',
  },
  'BAB IV — Produk & Validasi': {
    page: 'chapters',
    chapter: 'bab4',
    advice:
      'Cermati skor validasi ahli materi (95,56% + revisi 5 saraf kulit) dan ahli media (98,52%), serta perbedaan validitas vs efektivitas.',
  },
  'BAB IV — Analisis Statistik': {
    page: 'chapters',
    chapter: 'bab4',
    advice:
      'Ulangi modul Analisis Statistik: bedakan peran Shapiro-Wilk, Wilcoxon (n=24, Z=−4,247, p<0,001), Effect Size (r=0,61), serta N-Gain individual (0,52) vs Hake kelas (0,47).',
  },
  'BAB V — Penutup & Keterbatasan': {
    page: 'chapters',
    chapter: 'bab5',
    advice:
      'Latih refleksi kritis atas 7 keterbatasan penelitian (tanpa kelompok kontrol, testing effect, ceiling effect, dll.) pada BAB V.',
  },
  'METABODY — Sistem Ekskresi': {
    page: 'metabody',
    advice:
      'Eksplorasi kembali 4 stasiun METABODY (Nephron Core, Dermis Shield, Alveoli Airway, Hepar Lab) beserta mekanisme biologis dan variabel simulasinya.',
  },
};

/**
 * Menghitung analitik pembelajaran nyata dari aktivitas pengguna (tidak ada angka dekoratif).
 */
export function computeLearningAnalytics(
  progress: LearningProgress,
  totalFlashcards: number,
  totalQuizQuestions: number
): AnalyticsSummary {
  const completedModulesCount = progress.completedChapters.length;

  const quizValues = Object.values(progress.quizAttempts);
  const totalQuizAnswered = quizValues.length;
  const totalQuizCorrect = quizValues.filter((q) => q.isCorrect).length;
  const averageQuizScore =
    totalQuizAnswered > 0
      ? Math.round((totalQuizCorrect / totalQuizAnswered) * 100)
      : null;

  const fcEntries = Object.entries(progress.flashcardStatus);
  const flashcardsMastered = fcEntries.filter(([, s]) => s === 'mastered').length;
  const flashcardsReview = fcEntries.filter(([, s]) => s === 'review').length;

  const defenseSessionsCount = progress.defenseHistory.length;
  const defenseAverageScore =
    defenseSessionsCount > 0
      ? Math.round(
          progress.defenseHistory.reduce((s, d) => s + d.score, 0) /
            defenseSessionsCount
        )
      : null;

  // Progress keseluruhan dihitung proporsional dari aktivitas nyata:
  // 35% Modul Bab I-V + 15% Eksplorasi 4 Organ METABODY + 20% Kuis + 15% Flashcards + 15% Latihan Sidang (target min 5 sesi)
  const chapterRatio = completedModulesCount / TOTAL_MODULES;
  const organRatio = Math.min(1, progress.exploredOrgans.length / TOTAL_ORGANS);
  const quizRatio =
    totalQuizQuestions > 0
      ? Math.min(1, totalQuizCorrect / totalQuizQuestions)
      : 0;
  const flashcardRatio =
    totalFlashcards > 0
      ? Math.min(1, flashcardsMastered / totalFlashcards)
      : 0;
  const defenseRatio = Math.min(1, defenseSessionsCount / 5);

  const overallProgress = Math.round(
    chapterRatio * 35 +
      organRatio * 15 +
      quizRatio * 20 +
      flashcardRatio * 15 +
      defenseRatio * 15
  );

  // Hitung kesalahan nyata per topik
  const errorCounts = new Map<TopicArea, number>();
  for (const attempt of quizValues) {
    if (!attempt.isCorrect) {
      errorCounts.set(
        attempt.topic,
        (errorCounts.get(attempt.topic) ?? 0) + 1
      );
    }
  }
  for (const def of progress.defenseHistory) {
    if (def.score < 65) {
      errorCounts.set(def.topic, (errorCounts.get(def.topic) ?? 0) + 1);
    }
  }

  const weakTopics = Array.from(errorCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([topic, errorCount]) => {
      const route = TOPIC_ROUTING[topic];
      return {
        topic,
        errorCount,
        recommendation: route.advice,
        targetPage: route.page,
        targetChapter: route.chapter,
      };
    });

  const recommendations: string[] = [];
  if (weakTopics.length > 0) {
    for (const w of weakTopics.slice(0, 3)) {
      recommendations.push(`${w.topic} (${w.errorCount} catatan evaluasi): ${w.recommendation}`);
    }
  } else {
    if (completedModulesCount === 0) {
      recommendations.push(
        'Mulai dari Thesis Overview atau Modul 01 (BAB I) untuk membangun peta logika penelitian secara utuh.'
      );
    } else if (!progress.completedChapters.includes('bab3')) {
      recommendations.push(
        'Prioritaskan Modul 03 (BAB III — Metodologi) karena keputusan model Alessi & Trollip dan desain penelitian paling sering diuji.'
      );
    } else if (!progress.completedChapters.includes('bab4')) {
      recommendations.push(
        'Pelajari Modul 04 (BAB IV — Analisis Statistik) dan coba Kalkulator N-Gain agar siap menjawab pertanyaan seputar Wilcoxon, n=24, dan effect size 0,61.'
      );
    }
    if (progress.exploredOrgans.length < TOTAL_ORGANS) {
      recommendations.push(
        `Anda baru mengeksplorasi ${progress.exploredOrgans.length} dari 4 stasiun METABODY. Coba seluruh simulasi organ untuk menguasai hubungan variabel dan respons.`
      );
    }
    if (defenseSessionsCount < 3) {
      recommendations.push(
        'Uji kesiapan argumentasi lisan Anda melalui Simulator Sidang (Mock Defense) dengan ketiga tipe dosen penguji.'
      );
    }
  }

  return {
    overallProgress,
    completedModulesCount,
    totalModulesCount: TOTAL_MODULES,
    averageQuizScore,
    totalQuizAnswered,
    totalQuizCorrect,
    flashcardsMastered,
    flashcardsReview,
    defenseAverageScore,
    defenseSessionsCount,
    weakTopics,
    recommendations,
  };
}

/**
 * Mesin pencari basis pengetahuan lokal "Ask Your Thesis"
 */
export function answerThesisQuery(
  query: string,
  knowledgeBase: TutorEntry[]
): TutorResponse {
  const cleaned = query
    .toLowerCase()
    .replace(/[?!.,;:"'()]/g, ' ')
    .trim();

  if (!cleaned) {
    return {
      matched: false,
      title: 'Masukkan Pertanyaan Akademik',
      citation: 'Panduan Tutor',
      topic: 'Umum',
      factFromThesis:
        'Silakan tuliskan pertanyaan mengenai BAB I–V, teori belajar, model Alessi & Trollip, stasiun METABODY, statistik Wilcoxon/N-Gain, atau keterbatasan penelitian.',
      simpleExplanation:
        'Tutor lokal ini menjawab langsung berdasarkan isi 93 halaman skripsi Nanda Addi Wijaya tanpa membutuhkan koneksi internet atau API.',
      defenseTip:
        'Coba pilih salah satu pertanyaan pemantik untuk berlatih merangkai jawaban sidang.',
      followUps: [
        'Jelaskan penelitian saya dari awal',
        'Mengapa menggunakan Wilcoxon bukan t-test?',
        'Kenapa jumlah data analisis 24 bukan 27?',
      ],
    };
  }

  const STOPWORDS = new Set([
    'apa', 'apakah', 'berapa', 'mengapa', 'kenapa', 'bagaimana', 'siapa', 'kapan', 'dimana',
    'ini', 'itu', 'yang', 'dan', 'atau', 'dari', 'untuk', 'pada', 'dengan', 'dalam', 'di', 'ke',
    'adalah', 'yaitu', 'oleh', 'karena', 'agar', 'bisa', 'dapat', 'tidak', 'bukan', 'juga',
    'saya', 'anda', 'kita', 'nya', 'hari', 'tentang', 'secara', 'harus', 'jika', 'kalau',
    'jelaskan', 'bantu', 'memahami', 'jawab', 'pertanyaan', 'penguji',
  ]);

  const tokens = cleaned
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  let bestEntry: TutorEntry | null = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    let score = 0;
    let keywordHits = 0;
    const titleLower = entry.title.toLowerCase();
    const factLower = entry.factFromThesis.toLowerCase();

    for (const kw of entry.keywords) {
      const kwLower = kw.toLowerCase();
      const matchedKw =
        kwLower.length <= 4 && !kwLower.includes(' ')
          ? new RegExp(`\\b${kwLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(cleaned)
          : cleaned.includes(kwLower);
      if (matchedKw) {
        keywordHits += 1;
        score += kwLower.includes(' ') ? 10 : 6;
      }
    }

    for (const token of tokens) {
      if (titleLower.includes(token)) score += 3;
      if (factLower.includes(token)) score += 1;
    }

    // Harus ada kecocokan kata kunci domain atau skor judul/isi yang kuat
    if ((keywordHits > 0 || score >= 7) && score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (!bestEntry || bestScore < 6) {
    return {
      matched: false,
      isNotExplicit: true,
      title: 'Informasi Tidak Dijelaskan Secara Eksplisit dalam Skripsi',
      citation: 'Prinsip Akurasi Akademik (Naskah Skripsi 93 Halaman)',
      topic: 'Umum',
      factFromThesis:
        'Tidak dijelaskan secara eksplisit dalam skripsi. Basis pengetahuan ini hanya merujuk pada isi naskah skripsi Nanda Addi Wijaya (BAB I–V, Daftar Rujukan, dan Lampiran) agar tidak mengarang data atau teori di luar dokumen.',
      simpleExplanation:
        'Coba ajukan pertanyaan menggunakan istilah spesifik dari skripsi Anda, seperti: latar belakang/PISA, Alessi & Trollip, ADDIE, POE, Piaget, Mayer, 7 indikator C2, validasi ahli, revisi 5 saraf kulit, uji beta, Shapiro-Wilk, Wilcoxon, N-Gain 0,52 vs 0,47, effect size 0,61, 24 vs 27 siswa, atau keterbatasan penelitian.',
      defenseTip:
        'Jika penguji menanyakan hal yang memang tidak dibahas dalam skripsi, jujurlah bahwa hal tersebut berada di luar ruang lingkup penelitian saat ini, lalu kaitkan dengan saran untuk peneliti selanjutnya di BAB V hal. 67.',
      followUps: [
        'Jelaskan penelitian saya dari awal',
        'Apa perbedaan N-Gain 0,52 dan 0,47?',
        'Apa saja 7 keterbatasan penelitian saya?',
        'Apakah ada inkonsistensi di naskah skripsi saya?',
      ],
    };
  }

  return {
    matched: true,
    title: bestEntry.title,
    citation: bestEntry.citation,
    topic: bestEntry.topic,
    factFromThesis: bestEntry.factFromThesis,
    simpleExplanation: bestEntry.simpleExplanation,
    defenseTip: bestEntry.defenseTip,
    followUps: bestEntry.followUps,
  };
}
