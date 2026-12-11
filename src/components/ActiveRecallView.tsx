import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import type { EvaluationResult, LearningProgress, TopicArea } from '../types/thesis';
import {
  CASE_BASED_BANK,
  EXPLAIN_PROMPTS,
  FILL_BLANK_BANK,
  FLASHCARDS,
  MULTIPLE_CHOICE_BANK,
} from '../data/recallBank';
import { evaluateOpenResponse } from '../utils/statistics';

interface ActiveRecallViewProps {
  progress: LearningProgress;
  onSetFlashcardStatus: (id: string, status: 'mastered' | 'review') => void;
  onRecordQuizAttempt: (
    questionId: string,
    topic: TopicArea,
    selectedIndex: number,
    correctIndex: number
  ) => void;
  onCompleteFillBlank: (id: string) => void;
  onRecordExplainScore: (id: string, score: number) => void;
  onCompleteCaseStudy: (id: string) => void;
}

type RecallMode = 'flashcards' | 'mcq' | 'fill' | 'explain' | 'case';

export const ActiveRecallView: React.FC<ActiveRecallViewProps> = ({
  progress,
  onSetFlashcardStatus,
  onRecordQuizAttempt,
  onCompleteFillBlank,
  onRecordExplainScore,
  onCompleteCaseStudy,
}) => {
  const [mode, setMode] = useState<RecallMode>('flashcards');

  // Flashcards state
  const [fcIndex, setFcIndex] = useState<number>(0);
  const [fcFlipped, setFcFlipped] = useState<boolean>(false);
  const [fcOnlyReview, setFcOnlyReview] = useState<boolean>(false);

  // Fill in the blank state
  const [fillInputs, setFillInputs] = useState<Record<string, string>>({});
  const [fillChecked, setFillChecked] = useState<Record<string, boolean>>({});
  const [fillHints, setFillHints] = useState<Record<string, boolean>>({});

  // Explain in your own words state
  const [explainTexts, setExplainTexts] = useState<Record<string, string>>({});
  const [explainResults, setExplainResults] = useState<Record<string, EvaluationResult>>({});
  const [showIdeal, setShowIdeal] = useState<Record<string, boolean>>({});

  // Case based state
  const [caseAnswers, setCaseAnswers] = useState<Record<string, number>>({});

  const visibleFlashcards = fcOnlyReview
    ? FLASHCARDS.filter((f) => progress.flashcardStatus[f.id] === 'review')
    : FLASHCARDS;
  const safeFcIndex =
    visibleFlashcards.length > 0 ? fcIndex % visibleFlashcards.length : 0;
  const currentCard = visibleFlashcards[safeFcIndex];

  const handleCheckFill = (id: string, accepted: string[]) => {
    const raw = (fillInputs[id] ?? '').trim().toLowerCase();
    const ok = accepted.some((ans) => raw === ans.toLowerCase() || raw.includes(ans.toLowerCase()));
    setFillChecked((prev) => ({ ...prev, [id]: ok }));
    if (ok) onCompleteFillBlank(id);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          Academic Active Recall System · 5 Mode Latihan Penguasaan Skripsi
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Latihan Memori Aktif &amp; Penalaran Ilmiah
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Uji ketepatan angka, istilah teori, dan pengambilan keputusan metodologis Anda. Setiap jawaban tersimpan otomatis ke analitik belajar.
        </p>
      </header>

      {/* Mode Tabs */}
      <nav aria-label="Pilih mode Active Recall" className="flex flex-wrap gap-2">
        {(
          [
            ['flashcards', `1. Flashcards (${FLASHCARDS.length})`],
            ['mcq', `2. Pilihan Ganda (${MULTIPLE_CHOICE_BANK.length})`],
            ['fill', `3. Fill in the Blank (${FILL_BLANK_BANK.length})`],
            ['explain', `4. Explain in Your Own Words (${EXPLAIN_PROMPTS.length})`],
            ['case', `5. Case-Based (${CASE_BASED_BANK.length})`],
          ] as Array<[RecallMode, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-current={mode === id ? 'page' : undefined}
            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
              mode === id
                ? 'bg-[#002147] text-white border-[#002147]'
                : 'bg-white text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* ==================== 1. FLASHCARDS ==================== */}
      {mode === 'flashcards' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E7E5DF] rounded-lg p-4 text-xs sm:text-sm">
            <div className="flex items-center gap-4 text-[#595959]">
              <span>
                Dikuasai:{' '}
                <strong className="font-mono text-[#1f6b45]">
                  {Object.values(progress.flashcardStatus).filter((v) => v === 'mastered').length}
                </strong>
              </span>
              <span>
                Perlu Diulang:{' '}
                <strong className="font-mono text-[#8a3b2b]">
                  {Object.values(progress.flashcardStatus).filter((v) => v === 'review').length}
                </strong>
              </span>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#002147] cursor-pointer">
              <input
                type="checkbox"
                checked={fcOnlyReview}
                onChange={(e) => {
                  setFcOnlyReview(e.target.checked);
                  setFcIndex(0);
                  setFcFlipped(false);
                }}
                className="accent-[#002147]"
              />
              Hanya tampilkan kartu “Perlu Belajar Lagi”
            </label>
          </div>

          {currentCard ? (
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595959]">
                <span className="font-mono text-[#B69A58] font-semibold">
                  KARTU {safeFcIndex + 1} / {visibleFlashcards.length} · {currentCard.topic}
                </span>
                <span>{currentCard.citation}</span>
              </div>

              <button
                type="button"
                onClick={() => setFcFlipped((f) => !f)}
                className="w-full min-h-[220px] p-6 sm:p-8 text-left rounded-lg border transition-colors flex flex-col justify-between bg-[#F8F7F2] border-[#E7E5DF] hover:border-[#B69A58]"
              >
                <div>
                  <p className="text-xs font-mono text-[#595959] mb-3">
                    {fcFlipped ? 'JAWABAN & FAKTA SKRIPSI' : 'PERTANYAAN (KLIK UNTUK MEMBALIK KARTU)'}
                  </p>
                  {!fcFlipped ? (
                    <p className="font-serif text-xl sm:text-2xl font-bold text-[#002147] leading-snug">
                      {currentCard.front}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-base sm:text-lg text-[#00152E] leading-relaxed font-medium">
                        {currentCard.back}
                      </p>
                      <p className="text-xs sm:text-sm text-[#595959] pt-3 border-t border-[#E7E5DF]">
                        <strong>Catatan Sidang:</strong> {currentCard.extraNote}
                      </p>
                    </div>
                  )}
                </div>
                <p className="text-xs text-[#B69A58] font-semibold mt-4 inline-flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{fcFlipped ? 'Kembali ke pertanyaan' : 'Tampilkan jawaban'}</span>
                </p>
              </button>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFcIndex(
                        (safeFcIndex - 1 + visibleFlashcards.length) % visibleFlashcards.length
                      );
                      setFcFlipped(false);
                    }}
                    className="px-3.5 py-2 border border-[#E7E5DF] rounded-md text-xs font-medium text-[#002147] hover:border-[#B69A58] inline-flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFcIndex((safeFcIndex + 1) % visibleFlashcards.length);
                      setFcFlipped(false);
                    }}
                    className="px-3.5 py-2 border border-[#E7E5DF] rounded-md text-xs font-medium text-[#002147] hover:border-[#B69A58] inline-flex items-center gap-1"
                  >
                    Berikutnya <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSetFlashcardStatus(currentCard.id, 'review');
                      setFcIndex((safeFcIndex + 1) % visibleFlashcards.length);
                      setFcFlipped(false);
                    }}
                    className="px-4 py-2 text-xs font-semibold rounded-md border border-[#8a3b2b] text-[#8a3b2b] hover:bg-[#fff5f4] transition-colors"
                  >
                    Perlu Belajar Lagi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSetFlashcardStatus(currentCard.id, 'mastered');
                      setFcIndex((safeFcIndex + 1) % visibleFlashcards.length);
                      setFcFlipped(false);
                    }}
                    className="px-4 py-2 text-xs font-semibold rounded-md bg-[#002147] text-white hover:bg-[#00152E] transition-colors"
                  >
                    Saya Paham
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-8 text-center text-sm text-[#595959]">
              Belum ada kartu yang ditandai “Perlu Belajar Lagi”. Nonaktifkan filter untuk melihat seluruh 22 kartu.
            </div>
          )}
        </section>
      )}

      {/* ==================== 2. MULTIPLE CHOICE QUIZ ==================== */}
      {mode === 'mcq' && (
        <section className="space-y-4">
          {MULTIPLE_CHOICE_BANK.map((q, idx) => {
            const attempt = progress.quizAttempts[q.id];
            return (
              <article
                key={q.id}
                className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#595959]">
                  <span className="font-mono text-[#B69A58] font-semibold">
                    SOAL {String(idx + 1).padStart(2, '0')} · {q.difficulty.toUpperCase()} · {q.topic}
                  </span>
                  <span>{q.citation}</span>
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#002147]">
                  {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const hasAnswered = Boolean(attempt);
                    const isPicked = attempt?.selectedIndex === optIdx;
                    let cls =
                      'bg-[#F8F7F2] border-[#E7E5DF] text-[#00152E] hover:border-[#B69A58]';
                    if (hasAnswered) {
                      if (optIdx === q.correctIndex) {
                        cls = 'bg-[#002147] text-white border-[#002147]';
                      } else if (isPicked) {
                        cls = 'bg-[#fff5f4] text-[#8a3b2b] border-[#8a3b2b]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          onRecordQuizAttempt(q.id, q.topic, optIdx, q.correctIndex)
                        }
                        className={`w-full text-left px-4 py-2.5 text-sm border rounded-md transition-colors ${cls}`}
                      >
                        <span className="font-mono text-xs mr-2 opacity-80">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {attempt && (
                  <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md space-y-2 text-xs sm:text-sm">
                    <p className="font-semibold text-[#002147]">
                      {attempt.isCorrect
                        ? 'Jawaban Benar — Pembahasan Setiap Opsi:'
                        : 'Jawaban Belum Tepat — Pembahasan Setiap Opsi:'}
                    </p>
                    <ul className="space-y-1 text-[#595959]">
                      {q.optionExplanations.map((exp, i) => (
                        <li
                          key={i}
                          className={
                            i === q.correctIndex ? 'text-[#002147] font-medium' : undefined
                          }
                        >
                          <span className="font-mono mr-1.5">
                            {String.fromCharCode(65 + i)}.
                          </span>
                          {exp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* ==================== 3. FILL IN THE BLANK ==================== */}
      {mode === 'fill' && (
        <section className="space-y-4">
          {FILL_BLANK_BANK.map((item, idx) => {
            const val = fillInputs[item.id] ?? '';
            const status = fillChecked[item.id];
            const showHint = fillHints[item.id];

            return (
              <div
                key={item.id}
                className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-3"
              >
                <div className="flex flex-wrap justify-between gap-2 text-xs text-[#595959]">
                  <span className="font-mono text-[#B69A58] font-semibold">
                    ISIAN {String(idx + 1).padStart(2, '0')} · {item.topic}
                  </span>
                  <span>{item.citation}</span>
                </div>

                <p className="text-sm sm:text-base text-[#00152E] leading-relaxed">
                  {item.sentenceBefore}
                  <span className="font-mono font-bold text-[#002147] underline decoration-[#B69A58] mx-1">
                    {status === true ? item.canonicalAnswer : '___________'}
                  </span>
                  {item.sentenceAfter}
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      setFillInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Ketik istilah atau angka akademik..."
                    className="flex-1 px-3.5 py-2 text-sm bg-[#F8F7F2] border border-[#E7E5DF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
                  />
                  <button
                    type="button"
                    onClick={() => handleCheckFill(item.id, item.acceptedAnswers)}
                    className="px-4 py-2 text-xs font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E]"
                  >
                    Periksa
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFillHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="px-3.5 py-2 text-xs font-medium border border-[#E7E5DF] rounded-md text-[#595959] hover:text-[#002147] inline-flex items-center gap-1"
                  >
                    <HelpCircle className="w-3.5 h-3.5" /> Petunjuk
                  </button>
                </div>

                {showHint && (
                  <p className="text-xs text-[#595959]">
                    <strong>Petunjuk:</strong> {item.hint}
                  </p>
                )}

                {status !== undefined && (
                  <div className="p-3.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-xs sm:text-sm flex items-start gap-2">
                    {status ? (
                      <CheckCircle2 className="w-4 h-4 text-[#1f6b45] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#8a3b2b] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-semibold text-[#002147]">
                        {status
                          ? `Tepat! (${item.canonicalAnswer})`
                          : `Belum tepat. Jawaban baku: ${item.canonicalAnswer}`}
                      </p>
                      <p className="text-[#595959] mt-0.5">{item.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ==================== 4. EXPLAIN IN YOUR OWN WORDS ==================== */}
      {mode === 'explain' && (
        <section className="space-y-5">
          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-xs text-[#595959]">
            <strong>Catatan Akademik:</strong> Evaluasi otomatis di bawah memeriksa kehadiran konsep kunci dan konektor argumentasi sebagai alat bantu latihan mandiri — bukan penilaian akademik mutlak. Selalu bandingkan jawaban Anda dengan contoh jawaban ideal.
          </div>

          {EXPLAIN_PROMPTS.map((item, idx) => {
            const text = explainTexts[item.id] ?? '';
            const result = explainResults[item.id];
            const idealVisible = showIdeal[item.id];

            return (
              <article
                key={item.id}
                className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-wrap justify-between gap-2 text-xs text-[#595959]">
                  <span className="font-mono text-[#B69A58] font-semibold">
                    URAIAN 0{idx + 1} · {item.topic}
                  </span>
                  <span>{item.citation}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#002147]">
                  {item.question}
                </h3>
                <p className="text-xs text-[#595959]">
                  <strong>Panduan Poin:</strong> {item.guidance}
                </p>

                <textarea
                  rows={4}
                  value={text}
                  onChange={(e) =>
                    setExplainTexts((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Tuliskan penjelasan ilmiah dengan bahasa Anda sendiri..."
                  className="w-full p-3.5 text-sm bg-[#F8F7F2] border border-[#E7E5DF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const evalRes = evaluateOpenResponse(text, item.requiredConcepts);
                      setExplainResults((prev) => ({ ...prev, [item.id]: evalRes }));
                      onRecordExplainScore(item.id, evalRes.score);
                    }}
                    className="px-4 py-2 text-xs font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E]"
                  >
                    Evaluasi Penjelasan Saya
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setShowIdeal((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="px-4 py-2 text-xs font-medium border border-[#E7E5DF] text-[#002147] rounded-md hover:border-[#B69A58]"
                  >
                    {idealVisible ? 'Sembunyikan Jawaban Ideal' : 'Lihat Jawaban Ideal'}
                  </button>
                </div>

                {result && (
                  <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md space-y-3 text-xs sm:text-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif font-bold text-[#002147]">
                        Tingkat Kesiapan: {result.level}
                      </span>
                      <span className="font-mono font-bold text-[#002147]">
                        Skor Rubrik: {result.score}/100
                      </span>
                    </div>
                    <p className="text-[#595959]">{result.feedbackSummary}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      <div>
                        <p className="font-semibold text-[#1f6b45] mb-1">
                          Konsep Sudah Muncul ({result.matchedConcepts.length})
                        </p>
                        <ul className="space-y-1 text-xs text-[#00152E]">
                          {result.matchedConcepts.length > 0 ? (
                            result.matchedConcepts.map((c) => <li key={c}>✓ {c}</li>)
                          ) : (
                            <li className="text-[#595959]">Belum terdeteksi.</li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-[#8a3b2b] mb-1">
                          Konsep Perlu Ditambahkan ({result.missingConcepts.length})
                        </p>
                        <ul className="space-y-1 text-xs text-[#00152E]">
                          {result.missingConcepts.length > 0 ? (
                            result.missingConcepts.map((c) => <li key={c}>• {c}</li>)
                          ) : (
                            <li className="text-[#1f6b45]">Seluruh konsep kunci tercakup!</li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {idealVisible && (
                  <div className="p-4 bg-[#002147] text-white rounded-md text-xs sm:text-sm space-y-1">
                    <p className="font-mono text-[#B69A58] text-xs font-semibold">
                      CONTOH JAWABAN IDEAL BERDASARKAN SKRIPSI
                    </p>
                    <p className="leading-relaxed">{item.idealAnswer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* ==================== 5. CASE-BASED LEARNING ==================== */}
      {mode === 'case' && (
        <section className="space-y-4">
          {CASE_BASED_BANK.map((cs, idx) => {
            const chosen = caseAnswers[cs.id];
            const answered = chosen !== undefined;
            const correct = chosen === cs.correctIndex;

            return (
              <article
                key={cs.id}
                className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-wrap justify-between gap-2 text-xs text-[#595959]">
                  <span className="font-mono text-[#B69A58] font-semibold">
                    STUDI KASUS 0{idx + 1} · {cs.topic}
                  </span>
                  <span>{cs.citation}</span>
                </div>
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-sm text-[#00152E] leading-relaxed">
                  <strong>Skenario:</strong> {cs.scenario}
                </div>
                <h3 className="font-serif text-base font-bold text-[#002147]">
                  {cs.question}
                </h3>

                <div className="space-y-2">
                  {cs.options.map((opt, optIdx) => {
                    let cls =
                      'bg-white border-[#E7E5DF] text-[#00152E] hover:border-[#B69A58]';
                    if (answered) {
                      if (optIdx === cs.correctIndex) {
                        cls = 'bg-[#002147] text-white border-[#002147]';
                      } else if (chosen === optIdx) {
                        cls = 'bg-[#fff5f4] text-[#8a3b2b] border-[#8a3b2b]';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setCaseAnswers((prev) => ({ ...prev, [cs.id]: optIdx }));
                          if (optIdx === cs.correctIndex) onCompleteCaseStudy(cs.id);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm border rounded-md transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-xs sm:text-sm flex items-start gap-2">
                    {correct ? (
                      <CheckCircle2 className="w-4 h-4 text-[#1f6b45] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#8a3b2b] shrink-0 mt-0.5" />
                    )}
                    <p className="text-[#00152E] leading-relaxed">
                      <strong>{correct ? 'Keputusan Tepat. ' : 'Belum Tepat. '}</strong>
                      {cs.explanation}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
