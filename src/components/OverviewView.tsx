import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { OVERVIEW_QUESTIONS, RESEARCH_LOGIC_FLOW } from '../data/thesisCore';
import type { ChapterId, PageId } from '../types/thesis';

interface OverviewViewProps {
  onNavigate: (page: PageId, chapter?: ChapterId) => void;
  onLogActivity: (label: string, page: PageId, detail: string) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  onNavigate,
  onLogActivity,
}) => {
  const [selectedFlowId, setSelectedFlowId] = useState<string>(RESEARCH_LOGIC_FLOW[0].id);
  const [expandedQuestionId, setExpandedQuestionId] = useState<string>(OVERVIEW_QUESTIONS[0].id);

  const selectedFlow =
    RESEARCH_LOGIC_FLOW.find((f) => f.id === selectedFlowId) ?? RESEARCH_LOGIC_FLOW[0];

  const handleSelectFlow = (id: string, label: string) => {
    setSelectedFlowId(id);
    onLogActivity('Thesis Overview', 'overview', `Menelaah alur: ${label}`);
  };

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          Thesis Overview · Peta Utuh Penelitian (BAB I–V)
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Memahami Penelitian dari Awal hingga Akhir
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Kuasai benang merah logis yang menghubungkan masalah lapangan di SMP Negeri 25 Malang, landasan teori, pengembangan METABODY, validasi ahli, uji beta, analisis statistik, dan kesimpulan.
        </p>
      </header>

      <div className="gold-rule" />

      {/* Interactive 8-Step Research Logic Flow */}
      <section aria-label="Alur logika penelitian interaktif" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-serif text-2xl font-bold text-[#002147]">
            Alur Logika Penelitian (Klik Setiap Tahap)
          </h2>
          <span className="text-xs text-[#595959]">
            8 simpul koherensi vertikal · BAB I s.d. BAB V
          </span>
        </div>

        {/* Clickable Node Chain */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {RESEARCH_LOGIC_FLOW.map((step, index) => {
            const isSelected = step.id === selectedFlowId;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectFlow(step.id, step.label)}
                aria-pressed={isSelected}
                className={`p-4 text-left rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                  isSelected
                    ? 'bg-[#002147] text-white border-[#002147]'
                    : 'bg-white text-[#00152E] border-[#E7E5DF] hover:border-[#B69A58]'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span
                    className={`font-mono font-semibold ${
                      isSelected ? 'text-[#B69A58]' : 'text-[#595959]'
                    }`}
                  >
                    {step.order}
                  </span>
                  {index < RESEARCH_LOGIC_FLOW.length - 1 && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${
                        isSelected ? 'text-[#B69A58]' : 'text-[#B69A58]/70'
                      }`}
                    />
                  )}
                </div>
                <p className="font-serif text-sm font-bold leading-snug">
                  {step.label}
                </p>
                <p
                  className={`text-[11px] mt-1 ${
                    isSelected ? 'text-white/75' : 'text-[#595959]'
                  }`}
                >
                  {step.chapterRef}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detail Panel for Selected Flow Node */}
        <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E7E5DF]">
            <div>
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                TAHAP {selectedFlow.order} · {selectedFlow.chapterRef}
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                {selectedFlow.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                const idx = RESEARCH_LOGIC_FLOW.findIndex((f) => f.id === selectedFlowId);
                const next = RESEARCH_LOGIC_FLOW[(idx + 1) % RESEARCH_LOGIC_FLOW.length];
                handleSelectFlow(next.id, next.label);
              }}
              className="text-xs font-semibold text-[#002147] underline underline-offset-4 hover:text-[#B69A58] whitespace-nowrap"
            >
              Tahap Berikutnya →
            </button>
          </div>

          <p className="text-sm sm:text-base text-[#00152E] leading-relaxed">
            {selectedFlow.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="bg-[#F8F7F2] border border-[#E7E5DF] rounded-md p-4">
              <p className="text-xs font-semibold text-[#002147] mb-2">
                Fakta Kunci dari Naskah Skripsi
              </p>
              <ul className="space-y-2 text-sm text-[#00152E]">
                {selectedFlow.keyFacts.map((fact, idx) => (
                  <li key={idx} className="leading-relaxed">
                    • {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F8F7F2] border border-[#E7E5DF] rounded-md p-4 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#002147] mb-2">
                  Jembatan Logis ke Tahap Berikutnya
                </p>
                <p className="text-sm text-[#595959] leading-relaxed">
                  {selectedFlow.connectionToNext}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('chapters', 'bab1')}
                className="mt-4 text-xs font-semibold text-[#002147] underline underline-offset-4 hover:text-[#B69A58] self-start"
              >
                Pelajari rinciannya di Modul BAB I–V →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Fundamental Research Questions (Progressive Disclosure) */}
      <section aria-label="10 pertanyaan fundamental penelitian" className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#002147]">
            Sepuluh Pertanyaan Kunci Penelitian Anda
          </h2>
          <p className="text-sm text-[#595959] mt-1">
            Setiap keputusan penelitian dilengkapi jawaban singkat, rasional akademik, bukti empiris, dan rujukan halaman skripsi.
          </p>
        </div>

        <div className="space-y-3">
          {OVERVIEW_QUESTIONS.map((q) => {
            const isOpen = expandedQuestionId === q.id;
            return (
              <div
                key={q.id}
                className="bg-white border border-[#E7E5DF] rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedQuestionId(isOpen ? '' : q.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8F7F2]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B69A58]"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[#B69A58] font-semibold mr-2.5">
                      {q.number}.
                    </span>
                    <span className="font-serif text-base font-bold text-[#002147]">
                      {q.question}
                    </span>
                    <span className="block sm:inline sm:ml-3 text-xs text-[#595959]">
                      {q.citation}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#002147] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#595959] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#E7E5DF] space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-[#595959]">
                        Inti Jawaban (Bahasa Sederhana)
                      </p>
                      <p className="text-sm sm:text-base text-[#00152E] mt-1 leading-relaxed font-medium">
                        {q.shortAnswer}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-[#F8F7F2] rounded-md border border-[#E7E5DF]">
                        <p className="text-xs font-semibold text-[#002147]">
                          Rasional Akademik
                        </p>
                        <p className="text-sm text-[#595959] mt-1.5 leading-relaxed">
                          {q.academicRationale}
                        </p>
                      </div>
                      <div className="p-4 bg-[#F8F7F2] rounded-md border border-[#E7E5DF]">
                        <p className="text-xs font-semibold text-[#002147]">
                          Bukti &amp; Data Tertulis dalam Skripsi
                        </p>
                        <p className="text-sm text-[#00152E] mt-1.5 leading-relaxed">
                          {q.evidence}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Cross-Chapter Coherence Matrix */}
      <section aria-label="Matriks keterkaitan BAB I sampai BAB V" className="bg-white border border-[#E7E5DF] rounded-lg p-6">
        <h2 className="font-serif text-xl font-bold text-[#002147]">
          Matriks Keterkaitan BAB I – BAB V
        </h2>
        <p className="text-sm text-[#595959] mt-1 mb-5">
          Tunjukkan kepada penguji bahwa tidak ada satu pun bab yang berdiri sendiri tanpa alasan.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#002147] text-xs text-[#002147]">
                <th className="py-2.5 pr-4 font-semibold">Bab</th>
                <th className="py-2.5 pr-4 font-semibold">Fungsi Utama</th>
                <th className="py-2.5 pr-4 font-semibold">Elemen Kunci</th>
                <th className="py-2.5 font-semibold">Tautan ke Bab Lain</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5DF]">
              {[
                {
                  bab: 'BAB I',
                  id: 'bab1' as ChapterId,
                  fungsi: 'Merumuskan masalah & arah tujuan',
                  elemen: 'PISA 34%, miskonsepsi 31% & 21,14%, studi pendahuluan SMPN 25, 2 RM & 2 Tujuan, 10 spesifikasi produk.',
                  tautan: '2 RM menjadi 2 fokus pembuktian di BAB III–V.',
                },
                {
                  bab: 'BAB II',
                  id: 'bab2' as ChapterId,
                  fungsi: 'Membangun pijakan teori & research gap',
                  elemen: 'Alessi & Trollip, POE, Piaget, Mayer CTML, 6 unsur Prensky, 7 indikator C2, 7 studi terdahulu & 5 celah.',
                  tautan: 'Teori & 7 indikator C2 menjadi kisi-kisi angket & 20 soal di BAB III.',
                },
                {
                  bab: 'BAB III',
                  id: 'bab3' as ChapterId,
                  fungsi: 'Menetapkan prosedur R&D & uji statistik',
                  elemen: 'Planning–Design–Development, 18 & 27 butir validasi, One-Group O₁XO₂, Shapiro-Wilk, Wilcoxon, N-Gain, r.',
                  tautan: 'Seluruh instrumen & kriteria dieksekusi langsung pada BAB IV.',
                },
                {
                  bab: 'BAB IV',
                  id: 'bab4' as ChapterId,
                  fungsi: 'Menyajikan produk, validasi, statistik & 7 keterbatasan',
                  elemen: '4 stasiun METABODY, 95,56% & 98,52% + revisi 5 saraf, 81,11→90,00, Z=−4,247, r=0,61, N-Gain 0,52 vs 0,47.',
                  tautan: 'Menjawab 2 RM secara empiris & melahirkan 7 keterbatasan untuk BAB V.',
                },
                {
                  bab: 'BAB V',
                  id: 'bab5' as ChapterId,
                  fungsi: 'Menyimpulkan secara proporsional & memberi saran',
                  elemen: '2 butir kesimpulan terikat konteks SMPN 25 & 4.4.3; saran bagi guru, siswa, dan peneliti selanjutnya.',
                  tautan: 'Menutup siklus kembali ke 2 Rumusan Masalah BAB I.',
                },
              ].map((row) => (
                <tr key={row.bab} className="align-top">
                  <td className="py-3 pr-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onNavigate('chapters', row.id)}
                      className="font-serif font-bold text-[#002147] underline underline-offset-4 hover:text-[#B69A58]"
                    >
                      {row.bab}
                    </button>
                  </td>
                  <td className="py-3 pr-4 font-medium text-[#00152E]">{row.fungsi}</td>
                  <td className="py-3 pr-4 text-[#595959] leading-relaxed">{row.elemen}</td>
                  <td className="py-3 text-[#00152E] leading-relaxed">{row.tautan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
