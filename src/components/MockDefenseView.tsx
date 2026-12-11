import React, { useMemo, useState } from 'react';
import { Scale, Send, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import type { DefenseSessionRecord, EvaluationResult } from '../types/thesis';
import {
  DEFENSE_QUESTIONS,
  EXAMINERS,
  type ExaminerId,
} from '../data/defenseQuestions';
import { evaluateOpenResponse } from '../utils/statistics';

interface MockDefenseViewProps {
  defenseHistory: DefenseSessionRecord[];
  onRecordDefenseSession: (record: DefenseSessionRecord) => void;
}

type DefenseMode = 'practice' | 'exam' | 'rapid';

export const MockDefenseView: React.FC<MockDefenseViewProps> = ({
  defenseHistory,
  onRecordDefenseSession,
}) => {
  const [examinerId, setExaminerId] = useState<ExaminerId>('theoretical');
  const [mode, setMode] = useState<DefenseMode>('practice');
  const [difficultyFilter, setDifficultyFilter] = useState<0 | 1 | 2 | 3>(0);
  const [questionIdx, setQuestionIdx] = useState<number>(0);
  const [answerText, setAnswerText] = useState<string>('');
  const [lastEval, setLastEval] = useState<EvaluationResult | null>(null);
  const [showFollowUp, setShowFollowUp] = useState<boolean>(false);

  const examiner =
    EXAMINERS.find((e) => e.id === examinerId) ?? EXAMINERS[0];

  const pool = useMemo(() => {
    const byExaminer = DEFENSE_QUESTIONS.filter((q) => q.examinerId === examinerId);
    if (difficultyFilter === 0) return byExaminer;
    const filtered = byExaminer.filter((q) => q.difficulty === difficultyFilter);
    return filtered.length > 0 ? filtered : byExaminer;
  }, [examinerId, difficultyFilter]);

  const safeIdx = pool.length > 0 ? questionIdx % pool.length : 0;
  const currentQ = pool[safeIdx];

  const handleSwitchExaminer = (id: ExaminerId) => {
    setExaminerId(id);
    setQuestionIdx(0);
    setAnswerText('');
    setLastEval(null);
    setShowFollowUp(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ || !answerText.trim()) return;
    const evalResult = evaluateOpenResponse(answerText, currentQ.requiredConcepts);
    setLastEval(evalResult);

    const record: DefenseSessionRecord = {
      id: `def-${Date.now()}`,
      questionId: currentQ.id,
      examinerId: currentQ.examinerId,
      mode,
      question: currentQ.question,
      userAnswer: answerText.trim(),
      score: evalResult.score,
      matchedConcepts: evalResult.matchedConcepts,
      missingConcepts: evalResult.missingConcepts,
      topic: currentQ.topic,
      timestamp: new Date().toISOString(),
    };
    onRecordDefenseSession(record);
  };

  const handleNextQuestion = () => {
    setQuestionIdx((prev) => (prev + 1) % pool.length);
    setAnswerText('');
    setLastEval(null);
    setShowFollowUp(false);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          Mock Thesis Defense Simulator · 3 Dewan Penguji · {DEFENSE_QUESTIONS.length} Pertanyaan Sidang
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Ruang Simulasi Sidang Skripsi
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Latih ketenangan dan ketajaman argumen Anda menghadapi Penguji Teori, Penguji Metodologi &amp; Statistik, serta Penguji Kritis. Setiap pertanyaan bersumber langsung dari 93 halaman skripsi Anda.
        </p>
      </header>

      {/* Examiner Selector */}
      <section aria-label="Pilih dosen penguji" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {EXAMINERS.map((ex) => {
          const active = ex.id === examinerId;
          const count = DEFENSE_QUESTIONS.filter((q) => q.examinerId === ex.id).length;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSwitchExaminer(ex.id)}
              aria-pressed={active}
              className={`p-5 text-left rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                active
                  ? 'bg-[#002147] text-white border-[#002147]'
                  : 'bg-white text-[#00152E] border-[#E7E5DF] hover:border-[#B69A58]'
              }`}
            >
              <p
                className={`font-mono text-xs font-semibold ${
                  active ? 'text-[#B69A58]' : 'text-[#595959]'
                }`}
              >
                {ex.code} · {count} SOAL
              </p>
              <p className="font-serif text-lg font-bold mt-1">{ex.name}</p>
              <p
                className={`text-xs mt-1 leading-relaxed ${
                  active ? 'text-white/80' : 'text-[#595959]'
                }`}
              >
                {ex.title}
              </p>
            </button>
          );
        })}
      </section>

      {/* Mode & Difficulty Controls */}
      <div className="bg-white border border-[#E7E5DF] rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[#002147] mr-1">Mode Sidang:</span>
          {(
            [
              ['practice', 'Practice Mode (Petunjuk Konsep)'],
              ['exam', 'Examination Mode (Tanpa Petunjuk)'],
              ['rapid', 'Rapid Fire (Jawaban Singkat 60–90 dtk)'],
            ] as Array<[DefenseMode, string]>
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-md border transition-colors ${
                mode === m
                  ? 'bg-[#002147] text-white border-[#002147]'
                  : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="font-semibold text-[#595959] mr-1">Kesulitan:</span>
          {(
            [
              [0, 'Semua'],
              [1, 'Tingkat 1'],
              [2, 'Tingkat 2'],
              [3, 'Tingkat 3 (Kritis)'],
            ] as Array<[0 | 1 | 2 | 3, string]>
          ).map(([lvl, label]) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setDifficultyFilter(lvl);
                setQuestionIdx(0);
                setLastEval(null);
              }}
              className={`px-2.5 py-1 rounded border ${
                difficultyFilter === lvl
                  ? 'bg-[#B69A58] text-[#00152E] border-[#B69A58] font-semibold'
                  : 'bg-white text-[#595959] border-[#E7E5DF]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Defense Question Chamber */}
      {currentQ && (
        <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7E5DF] text-xs">
            <div className="flex items-center gap-2 text-[#002147]">
              <Scale className="w-4 h-4 text-[#B69A58]" />
              <span className="font-mono font-semibold text-[#B69A58]">
                PERTANYAAN #{currentQ.number} ({safeIdx + 1}/{pool.length}) · TINGKAT{' '}
                {currentQ.difficulty}
              </span>
              <span className="text-[#595959]">· {currentQ.topic}</span>
            </div>
            <span className="text-[#595959]">{currentQ.citation}</span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#595959]">
              {examiner.name} bertanya:
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#002147] leading-snug">
              “{currentQ.question}”
            </h2>
          </div>

          {mode === 'practice' && !lastEval && (
            <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-xs text-[#595959]">
              <p className="font-semibold text-[#002147] mb-1">
                Kisi-Kisi Konsep Kunci (Practice Mode):
              </p>
              <ul className="space-y-1">
                {currentQ.requiredConcepts.map((c) => (
                  <li key={c.label}>• {c.label}</li>
                ))}
              </ul>
            </div>
          )}

          {mode === 'rapid' && (
            <p className="text-xs text-[#8a3b2b] font-medium">
              Mode Rapid Fire: Biasakan menjawab padat, langsung ke inti bukti/angka skripsi dalam 3–4 kalimat tajam.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label htmlFor="defense-answer" className="block text-xs font-semibold text-[#002147]">
              Jawaban Sidang Anda:
            </label>
            <textarea
              id="defense-answer"
              rows={5}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Sampaikan argumen akademik Anda secara terstruktur (sertakan alasan, teori/metode, dan angka dari skripsi)..."
              className="w-full p-4 text-sm bg-[#F8F7F2] border border-[#E7E5DF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  disabled={!answerText.trim()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E] disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Serahkan &amp; Analisis Jawaban</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#E7E5DF] text-[#002147] rounded-md hover:border-[#B69A58]"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Pertanyaan Berikutnya</span>
                </button>
              </div>
              <span className="text-xs text-[#595959]">
                Fokus Penguji: {examiner.focusAreas[0]}
              </span>
            </div>
          </form>

          {/* Live Evaluation Result */}
          {lastEval && (
            <div
              data-testid="defense-eval-panel"
              className="pt-6 border-t border-[#E7E5DF] space-y-5"
            >
              <div className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs font-mono text-[#B69A58] font-semibold">
                      EVALUASI RUBRIK KESIAPAN SIDANG
                    </p>
                    <h3 className="font-serif text-xl font-bold text-[#002147]">
                      {lastEval.level}
                    </h3>
                  </div>
                  <p className="font-mono tabular-nums text-2xl font-bold text-[#002147]">
                    {lastEval.score}
                    <span className="text-sm font-normal text-[#595959]">/100</span>
                  </p>
                </div>

                <p className="text-sm text-[#00152E] leading-relaxed">
                  {lastEval.feedbackSummary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md">
                    <p className="font-semibold text-[#1f6b45] flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="w-4 h-4" /> Konsep yang Sudah Kuat (
                      {lastEval.matchedConcepts.length})
                    </p>
                    <ul className="space-y-1 text-[#00152E]">
                      {lastEval.matchedConcepts.length > 0 ? (
                        lastEval.matchedConcepts.map((c) => <li key={c}>✓ {c}</li>)
                      ) : (
                        <li className="text-[#595959]">Belum terdeteksi konsep kunci.</li>
                      )}
                    </ul>
                  </div>
                  <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md">
                    <p className="font-semibold text-[#8a3b2b] flex items-center gap-1.5 mb-2">
                      <AlertCircle className="w-4 h-4" /> Konsep yang Masih Kurang (
                      {lastEval.missingConcepts.length})
                    </p>
                    <ul className="space-y-1 text-[#00152E]">
                      {lastEval.missingConcepts.length > 0 ? (
                        lastEval.missingConcepts.map((c) => <li key={c}>• {c}</li>)
                      ) : (
                        <li className="text-[#1f6b45]">Seluruh poin wajib tercakup.</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Ideal Academic Answer */}
              <div className="p-5 bg-[#002147] text-white rounded-lg space-y-2">
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  CONTOH JAWABAN IDEAL SIDANG ({currentQ.citation})
                </p>
                <p className="text-sm leading-relaxed text-white/95">
                  {currentQ.idealAnswer}
                </p>
              </div>

              {/* Follow-up Question Trigger */}
              <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#002147]">
                    Pertanyaan Lanjutan (Follow-Up) dari {examiner.name}:
                  </p>
                  {showFollowUp ? (
                    <p className="font-serif italic text-sm text-[#00152E] mt-1">
                      “{currentQ.followUpQuestion}”
                    </p>
                  ) : (
                    <p className="text-xs text-[#595959] mt-0.5">
                      Uji kesiapan Anda terhadap pertanyaan susulan penguji.
                    </p>
                  )}
                </div>
                {!showFollowUp && (
                  <button
                    type="button"
                    onClick={() => setShowFollowUp(true)}
                    className="px-3.5 py-2 text-xs font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E] whitespace-nowrap shrink-0"
                  >
                    Tampilkan Follow-Up
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Recent Defense Session History */}
      {defenseHistory.length > 0 && (
        <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
          <h3 className="font-serif text-lg font-bold text-[#002147]">
            Riwayat Latihan Sidang Terakhir ({defenseHistory.length} Sesi)
          </h3>
          <div className="divide-y divide-[#E7E5DF]">
            {defenseHistory.slice(0, 5).map((rec) => (
              <div
                key={rec.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#002147] truncate">{rec.question}</p>
                  <p className="text-xs text-[#595959]">
                    {rec.topic} · Mode {rec.mode}
                  </p>
                </div>
                <span className="font-mono font-bold text-[#002147] shrink-0">
                  Skor {rec.score}/100
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
