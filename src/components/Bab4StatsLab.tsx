import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, XCircle, Filter } from 'lucide-react';
import { BETA_STUDENTS_DATA, VALIDATION_RESULTS } from '../data/thesisCore';
import {
  calculateNGain,
  computeDatasetMetrics,
} from '../utils/statistics';

interface Bab4StatsLabProps {
  statsPracticeCompleted: Record<string, boolean>;
  onCompleteStatsPractice: (id: string, isCorrect: boolean) => void;
}

interface StatsPracticeQuestion {
  id: string;
  prompt: string;
  citation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const STATS_PRACTICE_QUESTIONS: StatsPracticeQuestion[] = [
  {
    id: 'sp-1',
    prompt:
      'Uji Shapiro-Wilk (n = 24) menghasilkan p = 0,031 (pretest) dan p = 0,019 (posttest). Bagaimana keputusan uji hipotesis yang tepat?',
    citation: 'BAB IV hal. 59 (Tabel 4.9)',
    options: [
      'Gunakan Paired Sample t-Test karena p < 0,05 berarti data normal.',
      'Gunakan Wilcoxon Signed Rank Test karena p < 0,05 menandakan data tidak berdistribusi normal.',
      'Hapus data posttest agar distribusi menjadi normal.',
      'Gunakan Mann-Whitney U Test untuk dua kelompok independen.',
    ],
    correctIndex: 1,
    explanation:
      'Syarat data normal adalah p > 0,05. Karena p = 0,031 dan 0,019 (< 0,05), data tidak normal sehingga syarat Paired t-Test gugur dan dipilih uji nonparametrik berpasangan Wilcoxon Signed Rank Test.',
  },
  {
    id: 'sp-2',
    prompt:
      'Pada Tabel 4.11 hasil Wilcoxon, nilai Z tertulis negatif (Z = −4,247) dengan p < 0,001. Apa maknanya?',
    citation: 'BAB IV hal. 60 (Tabel 4.10–4.11)',
    options: [
      'Nilai peserta didik mengalami penurunan drastis setelah memakai METABODY.',
      'Terdapat perbedaan signifikan (H₀ ditolak); tanda negatif hanya menandakan perhitungan SPSS berbasis negative ranks, sedangkan 23 siswa naik dan 0 turun.',
      'Uji Wilcoxon gagal karena Z tidak boleh negatif.',
      'Artinya N-Gain otomatis masuk kategori Tinggi.',
    ],
    correctIndex: 1,
    explanation:
      'Tanda minus pada Z di SPSS berasal dari basis negative ranks (footnote b Tabel 4.11). Faktanya 23 siswa naik, 0 turun, dan 1 tetap (MAG: 70→70), dengan p < 0,001 (signifikan).',
  },
  {
    id: 'sp-3',
    prompt:
      'Bagaimana cara membaca angka rata-rata N-Gain individual = 0,52 secara akurat di hadapan penguji?',
    citation: 'BAB IV hal. 60–61 (Tabel 4.12)',
    options: [
      'Skor peserta didik meningkat sebesar 52 poin.',
      'Sebanyak 52% peserta didik lulus KKM 75.',
      'Rata-rata 24 peserta didik berhasil menutup 52% dari ruang peningkatan yang tersisa menuju skor 100 (kategori Sedang).',
      'Efektivitas media rendah karena di bawah 0,70.',
    ],
    correctIndex: 2,
    explanation:
      'N-Gain adalah rasio peningkatan aktual terhadap ruang peningkatan maksimum (100 − pretest). 0,52 berarti menutup 52% ruang tersisa (kategori Sedang, memenuhi syarat efektif g ≥ 0,30).',
  },
  {
    id: 'sp-4',
    prompt:
      'Mengapa pada perhitungan effect size r = |Z| / √N = 4,247 / √48 = 0,61 digunakan N = 48, bukan 24 atau 27?',
    citation: 'BAB III hal. 39; BAB IV hal. 60',
    options: [
      'Karena 48 adalah total observasi berpasangan (24 pretest + 24 posttest) sesuai rumus Fritz dkk. (2012).',
      'Karena terdapat 48 siswa di kelas VIII-C.',
      'Karena terdapat 48 soal pada tes pemahaman konsep.',
      'Karena 24 dikalikan 2 untuk memperbesar angka r.',
    ],
    correctIndex: 0,
    explanation:
      'Fritz, Morris, & Richler (2012) mendefinisikan N dalam r = |Z|/√N sebagai jumlah total observasi (24 skor pretest + 24 skor posttest = 48), menghasilkan r = 0,61 (Efek Besar).',
  },
  {
    id: 'sp-5',
    prompt:
      'Apa perbedaan sahih antara N-Gain 0,52 dan N-Gain 0,47 yang sama-sama tertulis pada BAB IV hal. 61?',
    citation: 'BAB IV hal. 60–61',
    options: [
      '0,52 adalah N-Gain pretest dan 0,47 adalah N-Gain posttest.',
      '0,52 adalah rata-rata N-Gain individual (n = 24), sedangkan 0,47 adalah N-Gain pembanding dari rata-rata kelas sesuai rumus asli Hake (1998).',
      '0,52 termasuk kategori Tinggi, sedangkan 0,47 kategori Sedang.',
      'Salah satunya merupakan salah ketik pembulatan SPSS.',
    ],
    correctIndex: 1,
    explanation:
      'Secara matematis rata-rata rasio (individual n=24 → 0,52) berbeda dengan rasio rata-rata (kelas Hake: (90,00−81,11)/(100−81,11) = 0,47). Keduanya masuk kategori Sedang dan harus dibedakan tegas saat sidang.',
  },
];

type TableFilter = 'all' | 'analyzed' | 'ceiling' | 'low';

export const Bab4StatsLab: React.FC<Bab4StatsLabProps> = ({
  statsPracticeCompleted,
  onCompleteStatsPractice,
}) => {
  const metrics = useMemo(() => computeDatasetMetrics(BETA_STUDENTS_DATA), []);
  const [tableFilter, setTableFilter] = useState<TableFilter>('all');

  // Interactive N-Gain Calculator State
  const [calcPre, setCalcPre] = useState<string>('80');
  const [calcPost, setCalcPost] = useState<string>('95');
  const parsedPre = calcPre === '' ? 0 : Number(calcPre);
  const parsedPost = calcPost === '' ? 0 : Number(calcPost);
  const calcResult = useMemo(
    () =>
      calculateNGain(
        Number.isFinite(parsedPre) ? parsedPre : 0,
        Number.isFinite(parsedPost) ? parsedPost : 0
      ),
    [parsedPre, parsedPost]
  );

  // Statistical Interpretation Practice State
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const enrichedRows = useMemo(() => {
    return BETA_STUDENTS_DATA.map((row) => {
      const res = calculateNGain(row.pretest, row.posttest);
      return {
        ...row,
        diff: row.posttest - row.pretest,
        nGain: res.nGain,
        category: res.category,
        isCeiling: row.pretest === 100,
      };
    });
  }, []);

  const filteredRows = useMemo(() => {
    if (tableFilter === 'analyzed') return enrichedRows.filter((r) => !r.isCeiling);
    if (tableFilter === 'ceiling') return enrichedRows.filter((r) => r.isCeiling);
    if (tableFilter === 'low') {
      return enrichedRows.filter((r) => !r.isCeiling && (r.nGain ?? 0) < 0.3);
    }
    return enrichedRows;
  }, [enrichedRows, tableFilter]);

  return (
    <div className="space-y-8">
      {/* 1. Validasi Ahli Visual Summary (Tabel 4.1 - 4.6) */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#E7E5DF]">
          <div>
            <p className="text-xs font-mono text-[#B69A58] font-semibold">
              UJI ALPHA · BAB IV SUBBAB 4.2 (HAL. 52–57)
            </p>
            <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
              Hasil Validasi Ahli Materi &amp; Ahli Media
            </h3>
          </div>
          <span className="text-xs text-[#595959]">
            Kriteria Arikunto (2013): Sangat Layak &gt; 80%
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ahli Materi */}
          <div className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#595959]">
                  Ahli Materi · {VALIDATION_RESULTS.material.totalItems} Butir
                </p>
                <p className="font-serif text-base font-bold text-[#002147] mt-0.5">
                  {VALIDATION_RESULTS.material.validator}
                </p>
                <p className="text-xs text-[#595959]">{VALIDATION_RESULTS.material.role}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono tabular-nums text-2xl font-bold text-[#002147]">
                  95,56%
                </p>
                <p className="font-mono text-xs text-[#595959]">Mean 4,78 / 5,00</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {VALIDATION_RESULTS.material.aspects.map((asp) => (
                <div key={asp.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#00152E] font-medium">
                      {asp.name} ({asp.items} butir)
                    </span>
                    <span className="font-mono tabular-nums text-[#002147] font-semibold">
                      {asp.percent.toFixed(2).replace('.', ',')}% · Mean{' '}
                      {asp.mean.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E7E5DF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#002147]"
                      style={{ width: `${asp.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E7E5DF] text-xs space-y-1.5 text-[#595959] leading-relaxed">
              <p>
                <strong className="text-[#002147]">Butir Skor 4:</strong>{' '}
                {VALIDATION_RESULTS.material.score4Notes}
              </p>
              <p>
                <strong className="text-[#002147]">Revisi Wajib (Tabel 4.6):</strong>{' '}
                {VALIDATION_RESULTS.material.revision}
              </p>
            </div>
          </div>

          {/* Ahli Media */}
          <div className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#595959]">
                  Ahli Media · {VALIDATION_RESULTS.media.totalItems} Butir
                </p>
                <p className="font-serif text-base font-bold text-[#002147] mt-0.5">
                  {VALIDATION_RESULTS.media.validator}
                </p>
                <p className="text-xs text-[#595959]">{VALIDATION_RESULTS.media.role}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono tabular-nums text-2xl font-bold text-[#002147]">
                  98,52%
                </p>
                <p className="font-mono text-xs text-[#595959]">Mean 4,93 / 5,00</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {VALIDATION_RESULTS.media.aspects.map((asp) => (
                <div key={asp.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#00152E] font-medium">
                      {asp.name} ({asp.items} butir)
                    </span>
                    <span className="font-mono tabular-nums text-[#002147] font-semibold">
                      {asp.percent.toFixed(2).replace('.', ',')}% · Mean{' '}
                      {asp.mean.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#E7E5DF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#B69A58]"
                      style={{ width: `${asp.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E7E5DF] text-xs space-y-1.5 text-[#595959] leading-relaxed">
              <p>
                <strong className="text-[#002147]">Butir Skor 4 (Lampiran 5):</strong>{' '}
                {VALIDATION_RESULTS.media.score4Notes}
              </p>
              <p>
                <strong className="text-[#002147]">Keputusan:</strong>{' '}
                {VALIDATION_RESULTS.media.revision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics From Scratch — Alur Pengambilan Keputusan Statistik */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
        <div className="pb-3 border-b border-[#E7E5DF]">
          <p className="text-xs font-mono text-[#B69A58] font-semibold">
            STATISTICS LAB FROM SCRATCH · BAB IV SUBBAB 4.3 (HAL. 57–61)
          </p>
          <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
            Memahami Statistik Penelitian dari Nol hingga Siap Sidang
          </h3>
          <p className="text-sm text-[#595959] mt-1">
            Empat tahap analisis empiris kelas VIII-C SMP Negeri 25 Malang (Rabu, 2 Desember 2026 · 3 × 40 menit · KKM 75).
          </p>
        </div>

        {/* 4 Summary Metric Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
            <p className="text-xs text-[#595959]">Deskriptif (N = {metrics.nTotal})</p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#002147] mt-1">
              81,11 → 90,00
            </p>
            <p className="text-xs text-[#595959] mt-1">
              Selisih +8,89 · KKM: 85,19% → 96,30% (23 → 26 siswa)
            </p>
          </div>
          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
            <p className="text-xs text-[#595959]">Shapiro-Wilk (n = {metrics.nAnalyzed})</p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#002147] mt-1">
              p = 0,031 &amp; 0,019
            </p>
            <p className="text-xs text-[#595959] mt-1">
              Keduanya &lt; 0,05 → Tidak normal → Wajib Wilcoxon
            </p>
          </div>
          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
            <p className="text-xs text-[#595959]">Wilcoxon &amp; Effect Size (n = 24)</p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#002147] mt-1">
              Z = −4,247 · r = 0,61
            </p>
            <p className="text-xs text-[#595959] mt-1">
              p &lt; 0,001 (Signifikan) · r = 4,247/√48 (Efek Besar)
            </p>
          </div>
          <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
            <p className="text-xs text-[#595959]">N-Gain Individual vs Kelas</p>
            <p className="font-mono tabular-nums text-xl font-bold text-[#002147] mt-1">
              0,52 vs 0,47
            </p>
            <p className="text-xs text-[#595959] mt-1">
              Keduanya kategori Sedang · 8 Tinggi, 10 Sedang, 6 Rendah
            </p>
          </div>
        </div>

        {/* Plain-Language Step-by-Step Guide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 border border-[#E7E5DF] rounded-md space-y-2">
            <p className="font-serif font-bold text-[#002147]">
              1. Mengapa N = 27 di Deskriptif, tetapi n = 24 di Inferensial?
            </p>
            <p className="text-[#595959] leading-relaxed">
              Tiga peserta didik (<strong>APA, KA1, MSM</strong>) sudah meraih nilai maksimal 100 sejak pretest (<em>ceiling effect</em>). Dalam rumus N-Gain, penyebut <span className="font-mono text-[#002147]">(100 − 100) = 0</span> sehingga tak terdefinisi. Ketiganya tetap tercatat di statistik deskriptif (Tabel 4.8), tetapi dikeluarkan dari Shapiro-Wilk, Wilcoxon, dan N-Gain agar konsisten. Adapun <strong>MAG</strong> (70 → 70) tetap masuk n = 24 sebagai <em>Ties = 1</em>.
            </p>
          </div>

          <div className="p-4 border border-[#E7E5DF] rounded-md space-y-2">
            <p className="font-serif font-bold text-[#002147]">
              2. Uji Normalitas: Shapiro-Wilk vs Paired t-Test vs Wilcoxon
            </p>
            <p className="text-[#595959] leading-relaxed">
              <strong>Paired Sample t-Test</strong> hanya sah bila data berdistribusi normal (p &gt; 0,05). Karena n = 24 (&lt; 50), digunakan <strong>Shapiro-Wilk</strong> yang menghasilkan pretest p = 0,031 dan posttest p = 0,019 (tidak normal). Oleh karena itu, beralih ke uji nonparametrik berpasangan <strong>Wilcoxon Signed Rank Test</strong> yang memeringkat besarnya selisih: <strong>23 Positive Ranks</strong> (naik), <strong>0 Negative Ranks</strong> (turun), <strong>1 Ties</strong> (tetap).
            </p>
          </div>

          <div className="p-4 border border-[#E7E5DF] rounded-md space-y-2">
            <p className="font-serif font-bold text-[#002147]">
              3. Memahami Effect Size r = 0,61 (Fritz dkk., 2012)
            </p>
            <p className="text-[#595959] leading-relaxed">
              Nilai <span className="font-mono text-[#002147]">p &lt; 0,001</span> hanya membuktikan perbedaan nyata secara statistik, bukan besarnya pengaruh. Dihitung <span className="font-mono text-[#002147]">r = |Z| / √N = 4,247 / √48 = 0,61</span> (N = 48 total observasi pretest + posttest). Karena r ≥ 0,50, ukuran efek masuk kategori <strong>Besar</strong> — mencerminkan konsistensi kuat arah peningkatan 23 dari 24 siswa.
            </p>
          </div>

          <div className="p-4 border border-[#E7E5DF] rounded-md space-y-2">
            <p className="font-serif font-bold text-[#002147]">
              4. Jangan Campuradukkan N-Gain 0,52 vs 0,47!
            </p>
            <p className="text-[#595959] leading-relaxed">
              <strong>0,52</strong> adalah rata-rata N-Gain individual dari 24 siswa (8 Tinggi [33,33%], 10 Sedang [41,67%], 6 Rendah [25,00%]). Keenam siswa berkategori rendah semuanya memiliki pretest 70–75. Sebagai pembanding, rumus asli <strong>Hake (1998)</strong> berbasis rata-rata kelas <span className="font-mono text-[#002147]">(90,00 − 81,11) / (100 − 81,11)</span> menghasilkan <strong>0,47</strong>. Keduanya masuk kategori <strong>Sedang</strong> (0,30 ≤ g &lt; 0,70).
            </p>
          </div>
        </div>
      </section>

      {/* 3. Interactive N-Gain Calculator */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E7E5DF]">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-[#B69A58]" />
            <div>
              <h3 className="font-serif text-xl font-bold text-[#002147]">
                Kalkulator N-Gain Interaktif (Adaptasi Hake, 1998)
              </h3>
              <p className="text-xs text-[#595959]">
                Uji langsung rumus BAB III hal. 39 atau pilih contoh siswa asli dari Tabel 4.7 (hal. 57–58).
              </p>
            </div>
          </div>
        </div>

        {/* Preset Student Buttons */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#595959] font-medium mr-1">Uji Data Siswa Asli:</span>
          {[
            { label: 'ADDM (80 → 95 · Tinggi)', pre: '80', post: '95' },
            { label: 'AAPH (80 → 90 · Sedang)', pre: '80', post: '90' },
            { label: 'AKNK (70 → 75 · Rendah)', pre: '70', post: '75' },
            { label: 'MAG (70 → 70 · Ties)', pre: '70', post: '70' },
            { label: 'APA (100 → 100 · Efek Plafon)', pre: '100', post: '100' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setCalcPre(preset.pre);
                setCalcPost(preset.post);
              }}
              className="px-3 py-1.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md text-[#002147] hover:border-[#B69A58] transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Inputs */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label
                htmlFor="ngain-pretest"
                className="block text-xs font-semibold text-[#002147] mb-1.5"
              >
                Skor Pretest (0 – 100)
              </label>
              <input
                id="ngain-pretest"
                type="number"
                min={0}
                max={100}
                value={calcPre}
                onChange={(e) => setCalcPre(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md font-mono text-base text-[#002147] focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
              />
            </div>

            <div>
              <label
                htmlFor="ngain-posttest"
                className="block text-xs font-semibold text-[#002147] mb-1.5"
              >
                Skor Posttest (0 – 100)
              </label>
              <input
                id="ngain-posttest"
                type="number"
                min={0}
                max={100}
                value={calcPost}
                onChange={(e) => setCalcPost(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md font-mono text-base text-[#002147] focus:outline-none focus:ring-2 focus:ring-[#B69A58]"
              />
            </div>

            <div className="p-3.5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md font-mono text-xs text-[#002147] space-y-1">
              <p className="text-[#595959] font-sans font-semibold">Rumus (Hake, 1998):</p>
              <p>g = (Posttest − Pretest) / (100 − Pretest)</p>
              <p>
                g = ({calcResult.posttest} − {calcResult.pretest}) / (100 − {calcResult.pretest})
              </p>
              <p>
                g = {calcResult.numerator} / {calcResult.denominator}
                {calcResult.valid && calcResult.nGain !== null
                  ? ` = ${calcResult.nGain.toFixed(2).replace('.', ',')}`
                  : ' = Tidak Terdefinisi (pembagian 0)'}
              </p>
            </div>
          </div>

          {/* Result Output */}
          <div className="lg:col-span-7 p-5 bg-[#002147] text-[#F8F7F2] rounded-lg space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-white/15">
              <div>
                <p className="text-xs text-[#B69A58] font-medium">HASIL PERHITUNGAN N-GAIN</p>
                <p
                  data-testid="ngain-output-value"
                  className="font-mono tabular-nums text-3xl font-bold text-white mt-1"
                >
                  {calcResult.valid && calcResult.nGain !== null
                    ? calcResult.nGain.toFixed(2).replace('.', ',')
                    : 'Tak Terdefinisi'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/70">Kategori Hake (1998)</p>
                <p
                  data-testid="ngain-output-category"
                  className="font-serif text-lg font-bold text-[#B69A58] mt-0.5"
                >
                  {calcResult.category}
                </p>
              </div>
            </div>

            <p className="text-sm text-white/90 leading-relaxed">{calcResult.explanation}</p>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs text-center font-mono">
              <div className="p-2 bg-white/5 rounded">
                <p className="text-white/60">Rendah</p>
                <p className="text-white font-semibold mt-0.5">g &lt; 0,30</p>
              </div>
              <div className="p-2 bg-white/5 rounded">
                <p className="text-white/60">Sedang (Efektif)</p>
                <p className="text-[#B69A58] font-semibold mt-0.5">0,30 ≤ g &lt; 0,70</p>
              </div>
              <div className="p-2 bg-white/5 rounded">
                <p className="text-white/60">Tinggi</p>
                <p className="text-white font-semibold mt-0.5">g ≥ 0,70</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full 27-Student Dataset Table (Tabel 4.7) */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-[#B69A58] font-semibold">
              DATA MENTAH UJI BETA · TABEL 4.7 (BAB IV HAL. 57–58)
            </p>
            <h3 className="font-serif text-xl font-bold text-[#002147] mt-0.5">
              Dataset Lengkap 27 Peserta Didik Kelas VIII-C
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-[#595959] mr-1" />
            {(
              [
                ['all', `Semua (27)`],
                ['analyzed', `Analisis n=24`],
                ['ceiling', `Efek Plafon (3)`],
                ['low', `N-Gain Rendah (6)`],
              ] as Array<[TableFilter, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTableFilter(key)}
                className={`px-3 py-1.5 rounded-md border transition-colors ${
                  tableFilter === key
                    ? 'bg-[#002147] text-white border-[#002147]'
                    : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto border border-[#E7E5DF] rounded-md">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F2] border-b border-[#E7E5DF] text-xs text-[#002147]">
                <th className="py-2.5 px-3 font-semibold">No</th>
                <th className="py-2.5 px-3 font-semibold">Kode Siswa</th>
                <th className="py-2.5 px-3 font-semibold font-mono text-right">Pretest</th>
                <th className="py-2.5 px-3 font-semibold font-mono text-right">Posttest</th>
                <th className="py-2.5 px-3 font-semibold font-mono text-right">Selisih</th>
                <th className="py-2.5 px-3 font-semibold font-mono text-right">N-Gain</th>
                <th className="py-2.5 px-3 font-semibold">Status Analisis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E5DF]">
              {filteredRows.map((r) => (
                <tr
                  key={r.no}
                  className={r.isCeiling ? 'bg-[#F8F7F2]/70 text-[#595959]' : 'bg-white'}
                >
                  <td className="py-2 px-3 font-mono tabular-nums text-xs">{r.no}</td>
                  <td className="py-2 px-3 font-mono font-semibold text-[#002147]">{r.code}</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-right">{r.pretest}</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-right">{r.posttest}</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-right">
                    {r.diff > 0 ? `+${r.diff}` : r.diff}
                  </td>
                  <td className="py-2 px-3 font-mono tabular-nums text-right font-semibold text-[#002147]">
                    {r.nGain !== null ? r.nGain.toFixed(2).replace('.', ',') : '—'}
                  </td>
                  <td className="py-2 px-3 text-xs">
                    {r.isCeiling ? (
                      <span className="text-[#8a3b2b] font-medium">
                        Eksklusi n=24 (Pretest 100 · Efek Plafon)
                      </span>
                    ) : r.diff === 0 ? (
                      <span className="text-[#8a3b2b] font-medium">
                        {r.category} · Wilcoxon Tie (0 naik)
                      </span>
                    ) : (
                      <span className="text-[#00152E]">{r.category}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Statistical Interpretation Practice */}
      <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-5">
        <div className="pb-3 border-b border-[#E7E5DF]">
          <p className="text-xs font-mono text-[#B69A58] font-semibold">
            STATISTICAL INTERPRETATION PRACTICE · 5 LATIHAN SIDANG
          </p>
          <h3 className="font-serif text-xl font-bold text-[#002147] mt-1">
            Latihan Membaca &amp; Mempertanggungjawabkan Output Statistik
          </h3>
          <p className="text-sm text-[#595959] mt-1">
            Pilih interpretasi akademik yang tepat; umpan balik langsung menunjukkan jebakan umum mahasiswa saat sidang.
          </p>
        </div>

        <div className="space-y-4">
          {STATS_PRACTICE_QUESTIONS.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-5 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg space-y-3"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-serif text-base font-bold text-[#002147]">
                    {idx + 1}. {q.prompt}
                  </p>
                  <span className="text-xs text-[#595959] shrink-0">{q.citation}</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    let btnStyle =
                      'bg-white border-[#E7E5DF] text-[#00152E] hover:border-[#B69A58]';
                    if (isAnswered) {
                      if (optIdx === q.correctIndex) {
                        btnStyle = 'bg-[#002147] text-white border-[#002147]';
                      } else if (isPicked) {
                        btnStyle = 'bg-[#fff5f4] text-[#8a3b2b] border-[#8a3b2b]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          onCompleteStatsPractice(q.id, optIdx === q.correctIndex);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm border rounded-md transition-colors ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md flex items-start gap-2.5 text-xs sm:text-sm">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#1f6b45] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#8a3b2b] shrink-0 mt-0.5" />
                    )}
                    <div className="text-[#00152E] leading-relaxed">
                      <span className="font-semibold">
                        {isCorrect ? 'Interpretasi Tepat. ' : 'Perlu Koreksi. '}
                      </span>
                      {q.explanation}
                    </div>
                  </div>
                )}

                {!isAnswered && statsPracticeCompleted[q.id] && (
                  <p className="text-xs text-[#1f6b45] font-medium">
                    Sudah pernah diselesaikan pada sesi sebelumnya.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
