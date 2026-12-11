import React from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Scale } from 'lucide-react';
import type { AnalyticsSummary, ChapterId, LearningProgress, PageId } from '../types/thesis';
import { MANUSCRIPT_INCONSISTENCIES, THESIS_IDENTITY } from '../data/thesisCore';

interface HomeViewProps {
  progress: LearningProgress;
  analytics: AnalyticsSummary;
  onNavigate: (page: PageId, chapter?: ChapterId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  analytics,
  onNavigate,
}) => {
  const nextChapter: ChapterId = !progress.completedChapters.includes('bab1')
    ? 'bab1'
    : !progress.completedChapters.includes('bab2')
    ? 'bab2'
    : !progress.completedChapters.includes('bab3')
    ? 'bab3'
    : !progress.completedChapters.includes('bab4')
    ? 'bab4'
    : 'bab5';

  const continueTarget = progress.lastActivity
    ? progress.lastActivity.page
    : 'chapters';

  return (
    <div className="space-y-10">
      {/* Editorial Academic Hero Banner */}
      <section className="bg-[#002147] text-[#F8F7F2] rounded-lg border border-[#00152E] p-7 sm:p-10">
        <div className="max-w-4xl">
          <p className="text-xs tracking-widest text-[#B69A58] font-medium">
            {THESIS_IDENTITY.subtitle} · {THESIS_IDENTITY.university} · {THESIS_IDENTITY.year}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight mt-3">
            {THESIS_IDENTITY.appName}
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-[#B69A58] mt-2">
            {THESIS_IDENTITY.tagline}
          </p>

          <div className="my-6 h-px bg-white/15" />

          <div className="space-y-2">
            <p className="text-xs text-white/65">
              {THESIS_IDENTITY.studentName} · NIM {THESIS_IDENTITY.nim} · {THESIS_IDENTITY.program} · Pembimbing: {THESIS_IDENTITY.advisor}
            </p>
            <h2 className="font-serif text-lg sm:text-xl text-white/95 leading-relaxed font-normal">
              “{THESIS_IDENTITY.title}”
            </h2>
          </div>

          <blockquote className="mt-6 pt-5 border-t border-white/10 font-serif italic text-sm sm:text-base text-white/85">
            “{THESIS_IDENTITY.motto}”
          </blockquote>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                continueTarget === 'chapters'
                  ? onNavigate('chapters', nextChapter)
                  : onNavigate(continueTarget)
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B69A58] text-[#00152E] font-semibold text-sm rounded-md hover:bg-[#c5aa69] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('defense')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent text-white border border-white/30 font-medium text-sm rounded-md hover:bg-white/10 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58]"
            >
              <Scale className="w-4 h-4 text-[#B69A58]" />
              <span>Start Mock Defense</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-white/85 hover:text-white text-sm underline underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] rounded"
            >
              Peta Logika Penelitian
            </button>
          </div>
        </div>
      </section>

      {/* Real Activity-Computed Metrics Row */}
      <section aria-label="Ringkasan progres belajar nyata">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-serif text-xl font-bold text-[#002147]">
            Status Penguasaan Skripsi Anda
          </h2>
          <span className="text-xs text-[#595959]">
            Dihitung langsung dari aktivitas belajar Anda
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
            <p className="text-xs text-[#595959]">Progress Pemahaman</p>
            <p className="font-mono tabular-nums text-3xl font-semibold text-[#002147] mt-2">
              {analytics.overallProgress}%
            </p>
            <div className="w-full h-1.5 bg-[#E7E5DF] rounded-full overflow-hidden mt-3">
              <div
                className="h-full bg-[#002147] transition-all duration-300"
                style={{ width: `${analytics.overallProgress}%` }}
              />
            </div>
            <p className="text-xs text-[#595959] mt-2">
              Modul, eksplorasi organ, kuis, flashcard &amp; sidang
            </p>
          </div>

          <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
            <p className="text-xs text-[#595959]">Modul BAB Selesai</p>
            <p className="font-mono tabular-nums text-3xl font-semibold text-[#002147] mt-2">
              {analytics.completedModulesCount}
              <span className="text-base font-normal text-[#595959]">
                /{analytics.totalModulesCount}
              </span>
            </p>
            <p className="text-xs text-[#595959] mt-3">
              {analytics.completedModulesCount === 5
                ? 'Seluruh BAB I–V telah diselesaikan.'
                : `Rekomendasi berikutnya: ${
                    ({
                      bab1: 'BAB I',
                      bab2: 'BAB II',
                      bab3: 'BAB III',
                      bab4: 'BAB IV',
                      bab5: 'BAB V',
                    } as Record<ChapterId, string>)[nextChapter]
                  }.`}
            </p>
          </div>

          <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
            <p className="text-xs text-[#595959]">Rata-Rata Hasil Kuis</p>
            <p className="font-mono tabular-nums text-3xl font-semibold text-[#002147] mt-2">
              {analytics.averageQuizScore !== null ? `${analytics.averageQuizScore}%` : '—'}
            </p>
            <p className="text-xs text-[#595959] mt-3">
              {analytics.totalQuizAnswered > 0
                ? `${analytics.totalQuizCorrect} benar dari ${analytics.totalQuizAnswered} soal terjawab`
                : 'Belum ada kuis dikerjakan'}
            </p>
          </div>

          <div className="bg-white border border-[#E7E5DF] rounded-lg p-5">
            <p className="text-xs text-[#595959]">Simulasi Sidang</p>
            <p className="font-mono tabular-nums text-3xl font-semibold text-[#002147] mt-2">
              {analytics.defenseAverageScore !== null ? `${analytics.defenseAverageScore}` : '—'}
              {analytics.defenseAverageScore !== null && (
                <span className="text-base font-normal text-[#595959]">/100</span>
              )}
            </p>
            <p className="text-xs text-[#595959] mt-3">
              {analytics.defenseSessionsCount > 0
                ? `${analytics.defenseSessionsCount} pertanyaan sidang dijawab`
                : 'Belum memulai latihan sidang'}
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Editorial Section: Weak Areas + Last Activity / Quick Routes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Kelemahan Materi & Rekomendasi Belajar */}
        <section className="lg:col-span-7 bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#002147]">
              Fokus Pendalaman &amp; Kelemahan Materi
            </h2>
            <p className="text-sm text-[#595959] mt-1">
              Analisis otomatis berdasarkan kesalahan kuis, skor simulasi sidang, dan cakupan modul Anda.
            </p>
          </div>

          <div className="gold-rule" />

          {analytics.weakTopics.length > 0 ? (
            <ul className="space-y-4">
              {analytics.weakTopics.slice(0, 3).map((item) => (
                <li
                  key={item.topic}
                  className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#002147]">
                      {item.topic} ·{' '}
                      <span className="font-mono text-xs text-[#8a3b2b]">
                        {item.errorCount} catatan perbaikan
                      </span>
                    </p>
                    <p className="text-xs text-[#595959] mt-1 leading-relaxed">
                      {item.recommendation}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetPage, item.targetChapter)}
                    className="px-3.5 py-2 text-xs font-medium bg-[#002147] text-white rounded-md hover:bg-[#00152E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Pelajari Ulang
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-3">
              {analytics.recommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B69A58] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#00152E] leading-relaxed">{rec}</p>
                </div>
              ))}
            </div>
          )}

          {/* Last Learning Activity */}
          <div className="pt-4 border-t border-[#E7E5DF]">
            <p className="text-xs font-semibold text-[#595959] mb-2">
              Aktivitas Belajar Terakhir
            </p>
            {progress.lastActivity ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-medium text-[#002147]">
                    {progress.lastActivity.label}
                  </span>
                  <span className="text-[#595959]">
                    {' '}
                    · {progress.lastActivity.detail}
                  </span>
                </div>
                <span className="font-mono text-xs text-[#595959] tabular-nums">
                  {new Date(progress.lastActivity.timestamp).toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            ) : (
              <p className="text-sm text-[#595959]">
                Belum ada aktivitas tercatat. Pilih modul BAB I–V atau mulai dari Thesis Overview.
              </p>
            )}
          </div>
        </section>

        {/* Right 5 cols: Academic Snapshot + Critical Audit Alert */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Verified Key Numbers Card */}
          <div className="bg-white border border-[#E7E5DF] rounded-lg p-6">
            <h2 className="font-serif text-lg font-bold text-[#002147]">
              Angka Kunci Skripsi (Fakta PDF)
            </h2>
            <p className="text-xs text-[#595959] mt-1">
              Rujukan cepat angka resmi dari BAB IV (hal. 52–61)
            </p>
            <dl className="mt-4 divide-y divide-[#E7E5DF] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">Validasi Ahli Materi</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  95,56% (Sangat Layak)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">Validasi Ahli Media</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  98,52% (Sangat Layak)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">Pretest → Posttest (N=27)</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  81,11 → 90,00 (+8,89)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">Wilcoxon (n=24)</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  Z = −4,247 · p &lt; 0,001
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">Effect Size r (N=48 obs.)</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  r = 0,61 (Besar)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#595959]">N-Gain Individual vs Kelas</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#002147]">
                  0,52 vs 0,47 (Sedang)
                </dd>
              </div>
            </dl>
          </div>

          {/* Audit Konsistensi Notice */}
          <div className="bg-white border border-[#E7E5DF] rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#B69A58] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-base font-bold text-[#002147]">
                  Catatan Audit Naskah ({MANUSCRIPT_INCONSISTENCIES.length} Temuan)
                </h3>
                <p className="text-xs text-[#595959] mt-1.5 leading-relaxed">
                  Terdapat beberapa ketidaksinkronan antara BAB IV dan Lampiran (misalnya saran kedua ahli materi di Lampiran 4 hal. 77 dan tanggal tanda tangan Lampiran 5 hal. 80) yang wajib Anda kuasai sebelum sidang.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('analytics')}
                  className="mt-3 text-xs font-semibold text-[#002147] underline underline-offset-4 hover:text-[#B69A58] transition-colors"
                >
                  Tinjau Seluruh Catatan Klarifikasi →
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Learning Pathway Navigation Grid (Understand -> Explore -> Practice -> Recall -> Apply -> Defend) */}
      <section aria-label="Alur pembelajaran akademik">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="font-serif text-xl font-bold text-[#002147]">
            Jalur Penguasaan Penelitian
          </h2>
          <span className="text-xs text-[#595959]">
            Understand · Explore · Practice · Recall · Defend
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: '01 · Understand',
              title: 'BAB I–V Deep Modules',
              desc: 'Kuasai sebab-akibat latar belakang, 12 teori BAB II, metodologi Alessi & Trollip, laboratorium statistik, dan 7 keterbatasan.',
              page: 'chapters' as PageId,
              cta: 'Buka Modul BAB I–V',
            },
            {
              step: '02 · Explore',
              title: 'METABODY Product Explorer',
              desc: 'Simulasikan langsung 4 organ ekskresi (Nephron Core, Dermis Shield, Alveoli Airway, Hepar Lab) beserta rasional interaksi POE.',
              page: 'metabody' as PageId,
              cta: 'Eksplorasi 4 Organ',
            },
            {
              step: '03 · Defend',
              title: 'Mock Defense & Ask Thesis',
              desc: 'Latih jawaban kritis menghadapi 3 tipe penguji (54 soal sidang) dan konsultasikan pertanyaan Anda ke tutor lokal.',
              page: 'defense' as PageId,
              cta: 'Masuk Ruang Sidang',
            },
          ].map((card) => (
            <div
              key={card.step}
              className="bg-white border border-[#E7E5DF] rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#B69A58]">{card.step}</p>
                <h3 className="font-serif text-lg font-bold text-[#002147] mt-1.5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#595959] mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(card.page)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#002147] hover:text-[#B69A58] transition-colors self-start"
              >
                <span>{card.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
