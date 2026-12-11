import React, { useState } from 'react';
import { MessageSquareText, Send, BookOpen, ShieldCheck } from 'lucide-react';
import type { TutorResponse } from '../types/thesis';
import { TUTOR_KNOWLEDGE_BASE } from '../data/tutorKnowledge';
import { answerThesisQuery } from '../utils/statistics';

interface TutorViewProps {
  onLogActivity: (label: string, detail: string) => void;
}

interface ChatTurn {
  id: string;
  query: string;
  response: TutorResponse;
}

const SUGGESTED_PROMPTS = [
  'Jelaskan penelitian saya dari awal',
  'Mengapa penelitian saya termasuk R&D?',
  'Mengapa menggunakan Alessi & Trollip dibandingkan ADDIE?',
  'Jelaskan uji Wilcoxon dengan analogi sederhana',
  'Kenapa jumlah data analisis 24 bukan 27?',
  'Apa perbedaan N-Gain 0,52 dan 0,47?',
  'Apa arti effect size 0,61?',
  'Apakah ada inkonsistensi di naskah skripsi saya?',
];

export const TutorView: React.FC<TutorViewProps> = ({ onLogActivity }) => {
  const [input, setInput] = useState<string>('');
  const [turns, setTurns] = useState<ChatTurn[]>([
    {
      id: 'welcome-turn',
      query: 'Jelaskan penelitian saya dari awal',
      response: answerThesisQuery('Jelaskan penelitian saya dari awal', TUTOR_KNOWLEDGE_BASE),
    },
  ]);

  const submitQuery = (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    const res = answerThesisQuery(trimmed, TUTOR_KNOWLEDGE_BASE);
    setTurns((prev) => [
      { id: `turn-${Date.now()}`, query: trimmed, response: res },
      ...prev,
    ]);
    setInput('');
    onLogActivity('Ask Your Thesis', trimmed.slice(0, 60));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          Ask Your Thesis · Academic Tutor Lokal (100% Luring · Berbasis 93 Halaman PDF)
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Tanya Jawab Mendalam Bersama Tutor Skripsi
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Ajukan pertanyaan tentang teori, metodologi, angka statistik, atau strategi menjawab penguji. Tutor ini memisahkan secara tegas antara fakta tertulis di skripsi, penjelasan sederhana, dan tips sidang — tanpa mengarang di luar dokumen.
        </p>
      </header>

      {/* Query Input Card */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
        <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="tutor-query" className="sr-only">
            Tuliskan pertanyaan akademik Anda
          </label>
          <input
            id="tutor-query"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Contoh: Kenapa jumlah data analisis 24 bukan 27?"
            className="flex-1 px-4 py-3 text-sm bg-[#F8F7F2] border border-[#E7E5DF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E] disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>Tanyakan</span>
          </button>
        </form>

        {/* Suggested Prompts */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#595959]">Pertanyaan Pemantik Populer:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => submitQuery(prompt)}
                className="px-3 py-1.5 text-xs bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-[#002147] hover:border-[#B69A58] transition-colors text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation History (Latest on Top for Instant Readability) */}
      <section aria-label="Riwayat konsultasi tutor" className="space-y-6">
        {turns.map((turn) => (
          <article
            key={turn.id}
            data-testid="tutor-response-card"
            className="bg-white border border-[#E7E5DF] rounded-lg overflow-hidden"
          >
            {/* User Question Banner */}
            <div className="px-6 py-4 bg-[#002147] text-white flex items-start gap-3">
              <MessageSquareText className="w-4 h-4 text-[#B69A58] shrink-0 mt-1" />
              <div>
                <p className="text-[11px] font-mono text-[#B69A58]">PERTANYAAN ANDA</p>
                <p className="font-serif text-base font-bold mt-0.5">{turn.query}</p>
              </div>
            </div>

            {/* Structured Academic Response */}
            <div className="p-6 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E7E5DF]">
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#002147]">
                  {turn.response.title}
                </h2>
                <span className="text-xs font-mono text-[#B69A58] font-semibold">
                  {turn.response.citation}
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                  <p className="text-xs font-semibold text-[#002147] flex items-center gap-1.5 mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#B69A58]" />
                    <span>Fakta Tertulis dalam Skripsi</span>
                  </p>
                  <p className="text-[#00152E] leading-relaxed">
                    {turn.response.factFromThesis}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-[#E7E5DF] rounded-md">
                    <p className="text-xs font-semibold text-[#002147] mb-1.5">
                      Penjelasan Sederhana (Analogi Akademik)
                    </p>
                    <p className="text-[#595959] leading-relaxed">
                      {turn.response.simpleExplanation}
                    </p>
                  </div>

                  <div className="p-4 border border-[#E7E5DF] rounded-md bg-[#F8F7F2]/50">
                    <p className="text-xs font-semibold text-[#002147] flex items-center gap-1.5 mb-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#B69A58]" />
                      <span>Strategi Menjawab di Sidang</span>
                    </p>
                    <p className="text-[#00152E] leading-relaxed">
                      {turn.response.defenseTip}
                    </p>
                  </div>
                </div>
              </div>

              {/* Follow-Up Question Buttons */}
              {turn.response.followUps.length > 0 && (
                <div className="pt-3 border-t border-[#E7E5DF] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#595959] mr-1">
                    Lanjutkan Belajar:
                  </span>
                  {turn.response.followUps.map((fu) => (
                    <button
                      key={fu}
                      type="button"
                      onClick={() => submitQuery(fu)}
                      className="px-3 py-1.5 text-xs bg-white border border-[#E7E5DF] rounded-md text-[#002147] hover:border-[#B69A58] transition-colors"
                    >
                      {fu}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
