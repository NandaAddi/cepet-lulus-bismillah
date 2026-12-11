import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  XCircle,
} from 'lucide-react';
import type { ChapterId, LearningProgress, PageId } from '../types/thesis';
import { BAB1_CONTENT } from '../data/thesisCore';
import {
  ALESSI_TROLLIP_MODEL,
  BAB2_THEORIES,
  BAB5_LIMITATIONS,
  MEDIA_COMPARISON_TABLE,
  WHY_THIS_METHOD_CHALLENGES,
} from '../data/theoriesAndMethods';
import { Bab4StatsLab } from './Bab4StatsLab';

interface ChaptersViewProps {
  activeChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  progress: LearningProgress;
  onToggleChapterComplete: (chapter: ChapterId) => void;
  onCompleteWhyMethod: (id: string, isCorrect: boolean) => void;
  onCompleteStatsPractice: (id: string, isCorrect: boolean) => void;
  onNavigate: (page: PageId) => void;
}

const CHAPTER_META: Array<{
  id: ChapterId;
  code: string;
  shortTitle: string;
  fullTitle: string;
  pages: string;
  priority?: string;
}> = [
  {
    id: 'bab1',
    code: 'MODUL 01',
    shortTitle: 'BAB I',
    fullTitle: 'Pendahuluan & Akar Masalah',
    pages: 'Hal. 1–9',
  },
  {
    id: 'bab2',
    code: 'MODUL 02',
    shortTitle: 'BAB II',
    fullTitle: 'Kajian Pustaka & 12 Landasan Teori',
    pages: 'Hal. 10–23',
  },
  {
    id: 'bab3',
    code: 'MODUL 03',
    shortTitle: 'BAB III',
    fullTitle: 'Metode Penelitian & Alessi–Trollip',
    pages: 'Hal. 24–39',
    priority: 'Prioritas Tertinggi Sidang',
  },
  {
    id: 'bab4',
    code: 'MODUL 04',
    shortTitle: 'BAB IV',
    fullTitle: 'Produk, Validasi & Lab Statistik',
    pages: 'Hal. 40–65',
  },
  {
    id: 'bab5',
    code: 'MODUL 05',
    shortTitle: 'BAB V',
    fullTitle: 'Penutup, Saran & Refleksi Kritis',
    pages: 'Hal. 66–67',
  },
];

export const ChaptersView: React.FC<ChaptersViewProps> = ({
  activeChapter,
  onSelectChapter,
  progress,
  onToggleChapterComplete,
  onCompleteWhyMethod,
  onCompleteStatsPractice,
  onNavigate,
}) => {
  // BAB II state
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>(BAB2_THEORIES[0].id);

  // BAB III state
  const [selectedAlessiStage, setSelectedAlessiStage] = useState<
    'planning' | 'design' | 'development'
  >('planning');
  const [selectedAttrId, setSelectedAttrId] = useState<string>(
    ALESSI_TROLLIP_MODEL.attributes[0].id
  );
  const [whyMethodAnswers, setWhyMethodAnswers] = useState<Record<string, number>>({});

  // BAB V state
  const [expandedLimit, setExpandedLimit] = useState<string>(BAB5_LIMITATIONS[0].number);

  const currentMeta =
    CHAPTER_META.find((c) => c.id === activeChapter) ?? CHAPTER_META[0];
  const isCompleted = progress.completedChapters.includes(activeChapter);

  const activeTheory =
    BAB2_THEORIES.find((t) => t.id === selectedTheoryId) ?? BAB2_THEORIES[0];
  const activeStage =
    ALESSI_TROLLIP_MODEL.stages.find((s) => s.id === selectedAlessiStage) ??
    ALESSI_TROLLIP_MODEL.stages[0];
  const activeAttr =
    ALESSI_TROLLIP_MODEL.attributes.find((a) => a.id === selectedAttrId) ??
    ALESSI_TROLLIP_MODEL.attributes[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          Chapter-by-Chapter Deep Learning · Sumber Tunggal Naskah Skripsi 93 Halaman
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Kurikulum Penguasaan BAB I – BAB V
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Setiap modul membedah alasan ilmiah di balik keputusan penelitian Anda — bukan sekadar ringkasan isi bab.
        </p>
      </header>

      {/* Chapter Switcher Tabs */}
      <nav
        aria-label="Pilih modul bab"
        className="grid grid-cols-2 sm:grid-cols-5 gap-2.5"
      >
        {CHAPTER_META.map((ch) => {
          const active = ch.id === activeChapter;
          const done = progress.completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              aria-current={active ? 'step' : undefined}
              className={`p-3.5 text-left rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                active
                  ? 'bg-[#002147] text-white border-[#002147]'
                  : 'bg-white text-[#00152E] border-[#E7E5DF] hover:border-[#B69A58]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span
                  className={`font-mono font-semibold ${
                    active ? 'text-[#B69A58]' : 'text-[#595959]'
                  }`}
                >
                  {ch.code}
                </span>
                {done ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      active ? 'text-[#B69A58]' : 'text-[#1f6b45]'
                    }`}
                  />
                ) : (
                  <Circle
                    className={`w-3.5 h-3.5 ${
                      active ? 'text-white/40' : 'text-[#E7E5DF]'
                    }`}
                  />
                )}
              </div>
              <p className="font-serif text-sm font-bold">{ch.shortTitle}</p>
              <p
                className={`text-[11px] mt-0.5 line-clamp-1 ${
                  active ? 'text-white/75' : 'text-[#595959]'
                }`}
              >
                {ch.pages}
              </p>
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Banner + Completion Action */}
      <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B69A58] font-semibold">
            {currentMeta.code} · {currentMeta.shortTitle} ({currentMeta.pages})
            {currentMeta.priority ? ` · ${currentMeta.priority}` : ''}
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#002147] mt-1">
            {currentMeta.fullTitle}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onToggleChapterComplete(activeChapter)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-[#1f6b45] text-white border-[#1f6b45] hover:bg-[#195939]'
              : 'bg-[#002147] text-white border-[#002147] hover:bg-[#00152E]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Modul Selesai Dikuasai' : 'Tandai Modul Selesai'}</span>
        </button>
      </div>

      {/* ==================== MODULE 01: BAB I ==================== */}
      {activeChapter === 'bab1' && (
        <div className="space-y-8">
          {/* Learning Objectives */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#002147]">
              Capaian Pemahaman Modul 01 ({BAB1_CONTENT.citation})
            </h3>
            <ul className="space-y-2 text-sm text-[#00152E]">
              {BAB1_CONTENT.learningObjectives.map((obj, idx) => (
                <li key={idx} className="leading-relaxed">
                  • {obj}
                </li>
              ))}
            </ul>
          </section>

          {/* 5-Step Ideal -> Aktual -> Gap -> Solusi -> Urgensi */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
            <div>
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                STRUKTUR ARGUMENTASI LATAR BELAKANG
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                Alur Sebab-Akibat: Mengapa Penelitian Ini Diperlukan?
              </h3>
            </div>
            <div className="space-y-3">
              {BAB1_CONTENT.whyNeededStructure.map((item) => (
                <div
                  key={item.step}
                  className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-serif font-bold text-[#002147]">{item.step}</p>
                    <span className="text-xs text-[#595959]">{item.citation}</span>
                  </div>
                  <p className="text-sm text-[#00152E] mt-1.5 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Rumusan Masalah <-> Tujuan */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#002147]">
              Keselarasan Rumusan Masalah &amp; Tujuan Pengembangan (Hal. 5)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BAB1_CONTENT.rumusanDanTujuan.map((rt) => (
                <div
                  key={rt.no}
                  className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-3"
                >
                  <p className="text-xs font-mono text-[#B69A58] font-semibold">
                    FOKUS PENELITIAN 0{rt.no}
                  </p>
                  <div>
                    <p className="text-xs font-semibold text-[#595959]">Rumusan Masalah</p>
                    <p className="text-sm font-medium text-[#002147] mt-1 leading-relaxed">
                      {rt.rumusan}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#595959]">Tujuan Pengembangan</p>
                    <p className="text-sm text-[#00152E] mt-1 leading-relaxed">{rt.tujuan}</p>
                  </div>
                  <div className="pt-2 border-t border-[#E7E5DF]">
                    <p className="text-xs font-semibold text-[#002147]">Mengapa Penting?</p>
                    <p className="text-xs text-[#595959] mt-1 leading-relaxed">{rt.alasan}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Manfaat, Spesifikasi Produk & Definisi Operasional */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#002147]">
                10 Spesifikasi Produk METABODY (Hal. 6–8)
              </h3>
              <ol className="space-y-2.5 text-sm text-[#00152E]">
                {BAB1_CONTENT.spesifikasiProduk.map((spec, idx) => (
                  <li key={idx} className="flex gap-3 leading-relaxed">
                    <span className="font-mono text-xs text-[#B69A58] font-semibold shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#002147]">
                  Manfaat Penelitian (Hal. 5–6)
                </h3>
                <p className="text-xs font-semibold text-[#B69A58]">Manfaat Teoretis</p>
                <p className="text-sm text-[#00152E] leading-relaxed">
                  {BAB1_CONTENT.manfaat.teoretis}
                </p>
                <div className="pt-2 border-t border-[#E7E5DF] space-y-2">
                  <p className="text-xs font-semibold text-[#B69A58]">Manfaat Praktis</p>
                  {BAB1_CONTENT.manfaat.praktis.map((m) => (
                    <p key={m.target} className="text-xs text-[#595959] leading-relaxed">
                      <strong className="text-[#002147]">{m.target}:</strong> {m.desc}
                    </p>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#002147]">
                  4 Definisi Operasional (Hal. 8–9)
                </h3>
                <div className="space-y-3">
                  {BAB1_CONTENT.definisiOperasional.map((d) => (
                    <div
                      key={d.term}
                      className="p-3 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md"
                    >
                      <p className="text-xs font-semibold text-[#002147]">
                        {d.term} · <span className="font-normal text-[#595959]">{d.citation}</span>
                      </p>
                      <p className="text-xs text-[#595959] mt-1 leading-relaxed">{d.def}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ==================== MODULE 02: BAB II ==================== */}
      {activeChapter === 'bab2' && (
        <div className="space-y-8">
          {/* Interactive 12-Theory Explorer */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Index */}
            <div className="lg:col-span-4 bg-white border border-[#E7E5DF] rounded-lg p-4 space-y-1.5">
              <p className="px-2 pb-2 text-xs font-mono text-[#B69A58] font-semibold">
                12 LANDASAN TEORI BAB II
              </p>
              {BAB2_THEORIES.map((th) => {
                const selected = th.id === selectedTheoryId;
                return (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setSelectedTheoryId(th.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-md text-xs sm:text-sm transition-colors flex items-start gap-2.5 ${
                      selected
                        ? 'bg-[#002147] text-white font-semibold'
                        : 'text-[#00152E] hover:bg-[#F8F7F2]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs shrink-0 mt-0.5 ${
                        selected ? 'text-[#B69A58]' : 'text-[#595959]'
                      }`}
                    >
                      {th.number}
                    </span>
                    <span className="leading-snug">{th.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Right 9-Field Academic Card */}
            <article className="lg:col-span-8 bg-white border border-[#E7E5DF] rounded-lg p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-[#E7E5DF]">
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  TEORI {activeTheory.number} · {activeTheory.citation}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#002147] mt-1">
                  {activeTheory.title}
                </h3>
                <p className="text-xs text-[#595959] mt-1">
                  Tokoh &amp; Rujukan: {activeTheory.figuresAndYear}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                  <p className="text-xs font-semibold text-[#002147]">
                    1. Definisi Tertulis dalam Skripsi
                  </p>
                  <p className="text-[#00152E] mt-1 leading-relaxed">
                    {activeTheory.thesisDefinition}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-[#E7E5DF] rounded-md">
                    <p className="text-xs font-semibold text-[#B69A58]">
                      2. Penjelasan Sederhana
                    </p>
                    <p className="text-[#00152E] mt-1 leading-relaxed">
                      {activeTheory.simpleExplanation}
                    </p>
                  </div>
                  <div className="p-4 border border-[#E7E5DF] rounded-md">
                    <p className="text-xs font-semibold text-[#002147]">
                      3. Penjelasan Akademik Mendalam
                    </p>
                    <p className="text-[#595959] mt-1 leading-relaxed">
                      {activeTheory.academicExplanation}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#002147] mb-2">
                    4. Prinsip / Komponen Utama
                  </p>
                  <ul className="space-y-1.5 text-[#00152E]">
                    {activeTheory.components.map((comp, i) => (
                      <li key={i} className="leading-relaxed">
                        • {comp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                    <p className="text-xs font-semibold text-[#002147]">
                      5. Penerapan dalam Penelitian &amp; METABODY
                    </p>
                    <p className="text-[#00152E] mt-1 leading-relaxed">
                      {activeTheory.applicationInThesis}
                    </p>
                  </div>
                  <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                    <p className="text-xs font-semibold text-[#002147]">
                      6. Mengapa Relevan dengan Penelitian Ini?
                    </p>
                    <p className="text-[#595959] mt-1 leading-relaxed">
                      {activeTheory.whyRelevant}
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-[#E7E5DF] rounded-md">
                  <p className="text-xs font-semibold text-[#002147]">
                    7. Contoh Konkret dalam Skripsi
                  </p>
                  <p className="text-[#00152E] mt-1 leading-relaxed">
                    {activeTheory.concreteExample}
                  </p>
                </div>

                <div className="p-4 bg-[#002147] text-white rounded-md">
                  <p className="text-xs font-semibold text-[#B69A58]">
                    8. Kemungkinan Pertanyaan Dosen Penguji
                  </p>
                  <p className="font-serif italic text-sm mt-1 leading-relaxed">
                    “{activeTheory.examinerQuestion}”
                  </p>
                </div>
              </div>
            </article>
          </section>

          {/* Visual SVG Diagrams: Piaget -> POE -> METABODY & Mayer CTML -> METABODY */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  PETA KONSEPTUAL · BAB II HAL. 15–16
                </p>
                <h3 className="font-serif text-lg font-bold text-[#002147] mt-0.5">
                  Hubungan Teori Piaget &amp; POE ke Alur METABODY
                </h3>
              </div>
              <svg
                viewBox="0 0 540 210"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram alur Piaget dan POE ke antarmuka METABODY"
              >
                <rect x="10" y="20" width="150" height="72" rx="6" fill="#002147" />
                <text x="85" y="47" textAnchor="middle" fill="#B69A58" fontSize="10" fontWeight="600">
                  TAB 1: PREDIKSI
                </text>
                <text x="85" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="11">
                  Kunci skema awal
                </text>
                <text x="85" y="80" textAnchor="middle" fill="#E7E5DF" fontSize="10">
                  (Piaget: Asimilasi)
                </text>

                <line x1="160" y1="56" x2="195" y2="56" stroke="#B69A58" strokeWidth="2" />
                <polygon points="195,51 205,56 195,61" fill="#B69A58" />

                <rect x="205" y="20" width="150" height="72" rx="6" fill="#002147" />
                <text x="280" y="47" textAnchor="middle" fill="#B69A58" fontSize="10" fontWeight="600">
                  TAB 2: EKSPLORASI
                </text>
                <text x="280" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="11">
                  Uji variabel &amp; 3 misi
                </text>
                <text x="280" y="80" textAnchor="middle" fill="#E7E5DF" fontSize="10">
                  (Disequilibrium)
                </text>

                <line x1="355" y1="56" x2="390" y2="56" stroke="#B69A58" strokeWidth="2" />
                <polygon points="390,51 400,56 390,61" fill="#B69A58" />

                <rect x="400" y="20" width="130" height="72" rx="6" fill="#002147" />
                <text x="465" y="47" textAnchor="middle" fill="#B69A58" fontSize="10" fontWeight="600">
                  TAB 3: PENJELASAN
                </text>
                <text x="465" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="11">
                  Prediksi vs Fakta
                </text>
                <text x="465" y="80" textAnchor="middle" fill="#E7E5DF" fontSize="10">
                  (Ekuilibrasi)
                </text>

                <rect x="60" y="125" width="420" height="66" rx="6" fill="#F8F7F2" stroke="#B69A58" />
                <text x="270" y="149" textAnchor="middle" fill="#002147" fontSize="11" fontWeight="700">
                  TAB 4: KUIS 7 INDIKATOR C2 (ANDERSON &amp; KRATHWOHL, 2001)
                </text>
                <text x="270" y="168" textAnchor="middle" fill="#595959" fontSize="10">
                  Usia 13–14 th (Inhelder &amp; Piaget): transisi operasional konkret → formal
                </text>
                <text x="270" y="182" textAnchor="middle" fill="#595959" fontSize="10">
                  Visualisasi konkret menjadi jangkar penalaran hipotetis-deduktif
                </text>
              </svg>
            </div>

            <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  PETA KONSEPTUAL · BAB II HAL. 16 &amp; BAB IV HAL. 62
                </p>
                <h3 className="font-serif text-lg font-bold text-[#002147] mt-0.5">
                  Penerapan CTML Richard Mayer (2021) di METABODY
                </h3>
              </div>
              <svg
                viewBox="0 0 540 210"
                className="w-full h-auto"
                role="img"
                aria-label="Diagram penerapan CTML Mayer pada antarmuka METABODY"
              >
                <rect x="10" y="14" width="160" height="46" rx="5" fill="#F8F7F2" stroke="#002147" />
                <text x="90" y="34" textAnchor="middle" fill="#002147" fontSize="10" fontWeight="700">
                  Dual Channels
                </text>
                <text x="90" y="49" textAnchor="middle" fill="#595959" fontSize="9.5">
                  SVG Organ + Teks Singkat
                </text>

                <rect x="190" y="14" width="160" height="46" rx="5" fill="#F8F7F2" stroke="#002147" />
                <text x="270" y="34" textAnchor="middle" fill="#002147" fontSize="10" fontWeight="700">
                  Limited Capacity
                </text>
                <text x="270" y="49" textAnchor="middle" fill="#595959" fontSize="9.5">
                  Zero-Scroll &amp; 4 Stasiun × 4 Tab
                </text>

                <rect x="370" y="14" width="160" height="46" rx="5" fill="#F8F7F2" stroke="#002147" />
                <text x="450" y="34" textAnchor="middle" fill="#002147" fontSize="10" fontWeight="700">
                  Active Processing
                </text>
                <text x="450" y="49" textAnchor="middle" fill="#595959" fontSize="9.5">
                  Manipulasi Variabel &amp; Misi
                </text>

                <line x1="90" y1="60" x2="270" y2="95" stroke="#B69A58" strokeWidth="1.5" />
                <line x1="270" y1="60" x2="270" y2="95" stroke="#B69A58" strokeWidth="1.5" />
                <line x1="450" y1="60" x2="270" y2="95" stroke="#B69A58" strokeWidth="1.5" />

                <rect x="40" y="95" width="460" height="96" rx="6" fill="#002147" />
                <text x="270" y="119" textAnchor="middle" fill="#B69A58" fontSize="10.5" fontWeight="700">
                  7 PRINSIP DESAIN TERIMPLEMENTASI DI HUD METABODY
                </text>
                <text x="270" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="10">
                  Multimedia · Koherensi (tanpa dekorasi berlebih) · Signaling (hotspot berdenyut)
                </text>
                <text x="270" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="10">
                  Spatial Contiguity (tooltip dekat organ) · Segmenting · Pre-training · Personalisasi
                </text>
                <text x="270" y="178" textAnchor="middle" fill="#B69A58" fontSize="10">
                  Validasi Ahli Media Komunikasi Visual = 100% (Mean 5,00)
                </text>
              </svg>
            </div>
          </section>

          {/* 4-Media Comparison Table */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
            <div>
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                PERBANDINGAN KONSEPTUAL · BAB II HAL. 12–15
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                Simulasi vs Game Edukasi vs Multimedia Interaktif vs Game Simulasi
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#002147] text-[#002147]">
                    <th className="py-2.5 pr-3 font-semibold">Dimensi</th>
                    <th className="py-2.5 px-3 font-semibold">Simulasi</th>
                    <th className="py-2.5 px-3 font-semibold">Game Edukasi</th>
                    <th className="py-2.5 px-3 font-semibold">Multimedia Interaktif</th>
                    <th className="py-2.5 pl-3 font-semibold text-[#B69A58] bg-[#002147] rounded-t-md">
                      Game Simulasi (METABODY)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E5DF]">
                  {MEDIA_COMPARISON_TABLE.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="py-3 pr-3 font-semibold text-[#002147]">
                        {row.dimension}
                      </td>
                      <td className="py-3 px-3 text-[#595959] leading-relaxed">
                        {row.simulasi}
                      </td>
                      <td className="py-3 px-3 text-[#595959] leading-relaxed">
                        {row.gameEdukasi}
                      </td>
                      <td className="py-3 px-3 text-[#595959] leading-relaxed">
                        {row.multimediaInteraktif}
                      </td>
                      <td className="py-3 pl-3 text-[#00152E] font-medium bg-[#F8F7F2] leading-relaxed">
                        {row.gameSimulasi}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* ==================== MODULE 03: BAB III (HIGHEST PRIORITY) ==================== */}
      {activeChapter === 'bab3' && (
        <div className="space-y-8">
          {/* Interactive Alessi & Trollip Diagram */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
            <div>
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                DIAGRAM INTERAKTIF · GAMBAR 3.1 BAB III HAL. 24–29
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                Model Pengembangan Alessi &amp; Trollip (2001): 3 Tahap + 3 Atribut
              </h3>
              <p className="text-sm text-[#595959] mt-1">
                Klik atribut penyeluruh atau salah satu dari tiga tahap utama untuk menelaah implementasi nyata pada METABODY.
              </p>
            </div>

            {/* 3 Overarching Attributes Bar */}
            <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-3">
              <p className="text-xs font-semibold text-[#002147]">
                Tiga Atribut Penyeluruh (Menaungi Seluruh Tahap secara Iteratif):
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ALESSI_TROLLIP_MODEL.attributes.map((attr) => {
                  const isSel = attr.id === selectedAttrId;
                  return (
                    <button
                      key={attr.id}
                      type="button"
                      onClick={() => setSelectedAttrId(attr.id)}
                      aria-pressed={isSel}
                      className={`px-3.5 py-2.5 text-left rounded-md border transition-colors ${
                        isSel
                          ? 'bg-[#B69A58] text-[#00152E] border-[#B69A58] font-semibold'
                          : 'bg-white text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
                      }`}
                    >
                      <p className="text-xs font-mono">{attr.name}</p>
                      <p className="text-xs opacity-80 mt-0.5">{attr.indonesian}</p>
                    </button>
                  );
                })}
              </div>
              <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md text-xs sm:text-sm space-y-1">
                <p className="text-[#002147] font-semibold">
                  {activeAttr.name} ({activeAttr.indonesian}):{' '}
                  <span className="font-normal text-[#595959]">{activeAttr.role}</span>
                </p>
                <p className="text-[#00152E]">
                  <strong>Wujud di METABODY:</strong> {activeAttr.inMetabody}
                </p>
              </div>
            </div>

            {/* 3 Main Stages Interactive Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ALESSI_TROLLIP_MODEL.stages.map((stage, idx) => {
                const isSel = stage.id === selectedAlessiStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedAlessiStage(stage.id)}
                    aria-pressed={isSel}
                    className={`p-4 text-left rounded-lg border transition-colors ${
                      isSel
                        ? 'bg-[#002147] text-white border-[#002147]'
                        : 'bg-white text-[#00152E] border-[#E7E5DF] hover:border-[#B69A58]'
                    }`}
                  >
                    <p
                      className={`font-mono text-xs ${
                        isSel ? 'text-[#B69A58]' : 'text-[#595959]'
                      }`}
                    >
                      TAHAP 0{idx + 1} · {stage.citation}
                    </p>
                    <p className="font-serif text-lg font-bold mt-1">
                      {stage.name} ({stage.indonesianName})
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Stage Implementation Details */}
            <div className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-4">
              <div>
                <h4 className="font-serif text-lg font-bold text-[#002147]">
                  {activeStage.name} — {activeStage.indonesianName}
                </h4>
                <p className="text-sm text-[#595959] mt-1">{activeStage.purpose}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeStage.steps.map((st) => (
                  <div
                    key={st.title}
                    className="p-4 bg-white border border-[#E7E5DF] rounded-md"
                  >
                    <p className="text-sm font-semibold text-[#002147]">{st.title}</p>
                    <p className="text-xs sm:text-sm text-[#595959] mt-1.5 leading-relaxed">
                      {st.implementation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Design, Instruments & Analysis Matrix */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                SUBJEK &amp; DESAIN (HAL. 29, 34)
              </p>
              <h4 className="font-serif text-base font-bold text-[#002147]">
                One-Group Pretest-Posttest (O₁ X O₂)
              </h4>
              <p className="text-xs sm:text-sm text-[#595959] leading-relaxed">
                27 peserta didik kelas VIII-C SMP Negeri 25 Malang, 1 pertemuan (3 × 40 menit) di laboratorium komputer pada Rabu, 2 Desember 2026.
              </p>
            </div>
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                INSTRUMEN (HAL. 30–37)
              </p>
              <h4 className="font-serif text-base font-bold text-[#002147]">
                Angket Validasi &amp; 20 Soal Tes C2
              </h4>
              <p className="text-xs sm:text-sm text-[#595959] leading-relaxed">
                Angket Ahli Materi (18 butir, Alessi &amp; Trollip), Ahli Media (27 butir, Wahono &amp; Leacock-Nesbit), dan 20 soal pilihan ganda C2 yang berbeda dari 20 soal kuis internal METABODY.
              </p>
            </div>
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                KRITERIA KEPUTUSAN (HAL. 38–39)
              </p>
              <h4 className="font-serif text-base font-bold text-[#002147]">
                Layak &gt; 60% · Efektif: p &lt; 0,05 &amp; g ≥ 0,30
              </h4>
              <p className="text-xs sm:text-sm text-[#595959] leading-relaxed">
                Kelayakan memakai Arikunto (2013; Sangat Layak &gt; 80%). Efektivitas wajib memenuhi 2 syarat sekaligus: perbedaan signifikan (Shapiro-Wilk → Wilcoxon) dan rata-rata N-Gain minimal Sedang.
              </p>
            </div>
          </section>

          {/* Interactive "Why This Method?" Challenge */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#E7E5DF]">
              <HelpCircle className="w-5 h-5 text-[#B69A58]" />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#002147]">
                  Tantangan Interaktif: “Why This Method?”
                </h3>
                <p className="text-xs text-[#595959]">
                  Uji kesiapan Anda mempertahankan setiap keputusan metodologis BAB III di depan penguji.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {WHY_THIS_METHOD_CHALLENGES.map((ch, idx) => {
                const picked = whyMethodAnswers[ch.id];
                const answered = picked !== undefined;
                const isRight = picked === ch.correctIndex;

                return (
                  <div
                    key={ch.id}
                    className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif text-base font-bold text-[#002147]">
                        {idx + 1}. {ch.question}
                      </p>
                      <span className="text-xs text-[#595959]">{ch.citation}</span>
                    </div>

                    <div className="space-y-2">
                      {ch.options.map((opt, optIdx) => {
                        let style =
                          'bg-white border-[#E7E5DF] text-[#00152E] hover:border-[#B69A58]';
                        if (answered) {
                          if (optIdx === ch.correctIndex) {
                            style = 'bg-[#002147] text-white border-[#002147]';
                          } else if (picked === optIdx) {
                            style = 'bg-[#fff5f4] text-[#8a3b2b] border-[#8a3b2b]';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setWhyMethodAnswers((prev) => ({
                                ...prev,
                                [ch.id]: optIdx,
                              }));
                              onCompleteWhyMethod(ch.id, optIdx === ch.correctIndex);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm border rounded-md transition-colors ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="p-4 bg-white border border-[#E7E5DF] rounded-md flex items-start gap-2.5 text-xs sm:text-sm">
                        {isRight ? (
                          <CheckCircle2 className="w-4 h-4 text-[#1f6b45] shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#8a3b2b] shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <p className="font-semibold text-[#002147]">
                            {isRight
                              ? 'Argumentasi Metodologis Tepat'
                              : 'Belum Tepat — Perhatikan Rasional Skripsi'}
                          </p>
                          <p className="text-[#00152E] leading-relaxed">
                            {isRight ? ch.thesisArgument : ch.wrongExplanation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ==================== MODULE 04: BAB IV ==================== */}
      {activeChapter === 'bab4' && (
        <div className="space-y-8">
          {/* METABODY 4-Station Product Summary Banner */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  PRODUK HASIL PENGEMBANGAN · BAB IV SUBBAB 4.1 (HAL. 40–51)
                </p>
                <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                  Arsitektur METABODY (HTML5 Luring · Zero-Scroll · Paper Cut-Out)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('metabody')}
                className="px-4 py-2 text-xs font-semibold bg-[#002147] text-white rounded-md hover:bg-[#00152E] transition-colors whitespace-nowrap self-start sm:self-center"
              >
                Buka Simulasi 4 Organ →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
              {[
                {
                  name: 'Nephron Core',
                  organ: 'Ginjal',
                  desc: 'Pemilahan 6 zat pada 3 tahap (Filtrasi–Reabsorpsi–Augmentasi) + slider air & garam/gula.',
                },
                {
                  name: 'Dermis Shield',
                  organ: 'Kulit',
                  desc: 'Slider suhu 15–42°C (vasokonstriksi vs vasodilatasi), keringat, rambut + revisi 5 reseptor saraf.',
                },
                {
                  name: 'Alveoli Airway',
                  organ: 'Paru-paru',
                  desc: 'Difusi O₂/CO₂/H₂O, slider polutan jelaga, laju napas 16 vs 28/menit & grafik komposisi udara.',
                },
                {
                  name: 'Hepar Lab',
                  organ: 'Hati',
                  desc: '3 langkah A–B–C perombakan eritrosit → globin + heme → Fe + bilirubin & NH₃ → urea ke ginjal.',
                },
              ].map((st) => (
                <div
                  key={st.name}
                  className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md"
                >
                  <p className="font-mono text-[11px] text-[#B69A58] font-semibold">
                    {st.organ.toUpperCase()}
                  </p>
                  <p className="font-serif font-bold text-[#002147] mt-0.5">{st.name}</p>
                  <p className="text-xs text-[#595959] mt-1.5 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Complete Statistics Lab */}
          <Bab4StatsLab
            statsPracticeCompleted={progress.statsPracticeCompleted}
            onCompleteStatsPractice={onCompleteStatsPractice}
          />
        </div>
      )}

      {/* ==================== MODULE 05: BAB V ==================== */}
      {activeChapter === 'bab5' && (
        <div className="space-y-8">
          {/* Conclusions & Implications */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                SUBBAB 5.1 · KESIMPULAN (HAL. 66)
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147]">
                Dua Butir Kesimpulan Resmi (Sejajar 2 Rumusan Masalah)
              </h3>
              <div className="space-y-3 text-sm text-[#00152E]">
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md leading-relaxed">
                  <p className="font-semibold text-[#002147] mb-1">1. Kelayakan Produk</p>
                  METABODY dinyatakan <strong>Sangat Layak</strong> menurut ahli materi (95,56%, Mean 4,78) dan ahli media (98,52%, Mean 4,93) serta telah melalui revisi penambahan 5 reseptor saraf kulit sebelum uji beta.
                </div>
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md leading-relaxed">
                  <p className="font-semibold text-[#002147] mb-1">2. Efektivitas Produk</p>
                  METABODY dinyatakan <strong>efektif dalam kategori sedang</strong> pada konteks uji beta kelas VIII-C SMPN 25 Malang: skor rata-rata naik 81,11 → 90,00 (ketuntasan KKM 85,19% → 96,30%), Wilcoxon Z = −4,247 (p &lt; 0,001; n = 24), effect size r = 0,61 (Besar), dan N-Gain individual 0,52 (Hake kelas 0,47), dimaknai dalam batas keterbatasan desain subbab 4.4.3.
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                SUBBAB 5.2 · SARAN &amp; IMPLIKASI (HAL. 66–67)
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147]">
                Rekomendasi Operasional bagi Pemangku Kepentingan
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#595959]">
                <div className="p-3.5 border border-[#E7E5DF] rounded-md">
                  <p className="font-semibold text-[#002147]">Bagi Pendidik (Guru IPA)</p>
                  <p className="mt-1 leading-relaxed">
                    Gunakan METABODY dalam beberapa pertemuan (multi-sesi), padukan dengan diskusi kelas dan LKPD refleksi, serta beri pendampingan khusus bagi peserta didik berpemahaman awal rendah (pretest 70–75).
                  </p>
                </div>
                <div className="p-3.5 border border-[#E7E5DF] rounded-md">
                  <p className="font-semibold text-[#002147]">Bagi Peserta Didik</p>
                  <p className="mt-1 leading-relaxed">
                    Manfaatkan fitur manipulasi variabel dan Tab Penjelasan secara mandiri berulang-ulang untuk menguji pemahaman sebab-akibat, bukan sekadar mengejar skor kuis.
                  </p>
                </div>
                <div className="p-3.5 border border-[#E7E5DF] rounded-md">
                  <p className="font-semibold text-[#002147]">Bagi Peneliti Selanjutnya</p>
                  <p className="mt-1 leading-relaxed">
                    Terapkan desain eksperimen/kuasi-eksperimen dengan kelompok kontrol, uji validitas &amp; reliabilitas butir soal secara empiris, libatkan lebih banyak validator &amp; angket respons siswa, perluas ke beberapa kelas/sekolah, serta uji retensi jangka panjang.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Critical Reflection: All 7 Limitations */}
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
            <div>
              <p className="text-xs font-mono text-[#B69A58] font-semibold">
                CRITICAL REFLECTION · BAB IV SUBBAB 4.4.3 (HAL. 64–65)
              </p>
              <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
                Tujuh Keterbatasan Penelitian &amp; Strategi Pertahanan Sidang
              </h3>
              <p className="text-sm text-[#595959] mt-1">
                Kejujuran terhadap keterbatasan adalah senjata terkuat menghadapi Penguji Kritis. Klik setiap keterbatasan untuk melihat serangan penguji dan pembelaan akademiknya.
              </p>
            </div>

            <div className="space-y-3">
              {BAB5_LIMITATIONS.map((lim) => {
                const open = expandedLimit === lim.number;
                return (
                  <div
                    key={lim.number}
                    className="border border-[#E7E5DF] rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedLimit(open ? '' : lim.number)}
                      aria-expanded={open}
                      className="w-full px-5 py-4 bg-[#F8F7F2]/60 hover:bg-[#F8F7F2] text-left flex items-center justify-between gap-4 transition-colors"
                    >
                      <div>
                        <span className="font-mono text-xs text-[#B69A58] font-semibold mr-2">
                          KETERBATASAN {lim.number}
                        </span>
                        <span className="font-serif text-base font-bold text-[#002147]">
                          {lim.title}
                        </span>
                      </div>
                      {open ? (
                        <ChevronUp className="w-4 h-4 text-[#002147] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#595959] shrink-0" />
                      )}
                    </button>

                    {open && (
                      <div className="p-5 bg-white border-t border-[#E7E5DF] space-y-4 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-[#595959]">
                            Pernyataan Resmi dalam Skripsi ({lim.citation})
                          </p>
                          <p className="text-[#00152E] mt-1 leading-relaxed">
                            {lim.thesisStatement}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-[#fff5f4] border border-[#f1d5d1] rounded-md">
                            <p className="text-xs font-semibold text-[#8a3b2b]">
                              Potensi Serangan Dosen Penguji
                            </p>
                            <p className="font-serif italic text-[#00152E] mt-1 leading-relaxed">
                              “{lim.examinerAttack}”
                            </p>
                          </div>
                          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                            <p className="text-xs font-semibold text-[#002147]">
                              Pembelaan Akademik yang Matang
                            </p>
                            <p className="text-[#00152E] mt-1 leading-relaxed">
                              {lim.academicDefense}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-[#595959]">
                          <strong className="text-[#002147]">Saran Solusi Penelitian Lanjutan:</strong>{' '}
                          {lim.futureSolution}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
