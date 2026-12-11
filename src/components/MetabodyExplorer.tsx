import React, { useEffect, useState } from 'react';
import { CheckCircle2, Droplets, Flame, Wind, FlaskConical, Info } from 'lucide-react';

interface MetabodyExplorerProps {
  exploredOrgans: string[];
  onMarkOrganExplored: (organId: string, label: string) => void;
}

type OrganId = 'ginjal' | 'kulit' | 'paru' | 'hati';

const ORGAN_TABS: Array<{
  id: OrganId;
  station: string;
  organ: string;
  citation: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'ginjal', station: 'Nephron Core', organ: 'Ginjal', citation: 'BAB II hal. 18–19; BAB IV hal. 44–45', icon: Droplets },
  { id: 'kulit', station: 'Dermis Shield', organ: 'Kulit', citation: 'BAB II hal. 19; BAB IV hal. 46–47, 56', icon: Flame },
  { id: 'paru', station: 'Alveoli Airway', organ: 'Paru-paru', citation: 'BAB II hal. 19; BAB IV hal. 48', icon: Wind },
  { id: 'hati', station: 'Hepar Lab', organ: 'Hati', citation: 'BAB II hal. 19–20; BAB IV hal. 49–50', icon: FlaskConical },
];

const NERVE_RECEPTORS = [
  { code: 'S1', name: 'Saraf Sentuhan', role: 'Mendeteksi sentuhan ringan pada permukaan kulit (revisi Ahli Materi Tabel 4.6).' },
  { code: 'S2', name: 'Saraf Tekanan', role: 'Mendeteksi tekanan mekanis yang lebih dalam pada lapisan dermis.' },
  { code: 'S3', name: 'Saraf Getaran', role: 'Mendeteksi rangsangan getaran mekanis cepat pada jaringan kulit.' },
  { code: 'S4', name: 'Saraf Suhu', role: 'Mendeteksi perubahan suhu lingkungan (panas/dingin) sebagai pemicu sinyal termoregulasi.' },
  { code: 'S5', name: 'Saraf Nyeri', role: 'Ujung saraf bebas yang mendeteksi rangsangan berbahaya/nyeri untuk perlindungan tubuh.' },
];

export const MetabodyExplorer: React.FC<MetabodyExplorerProps> = ({
  exploredOrgans,
  onMarkOrganExplored,
}) => {
  const [activeOrgan, setActiveOrgan] = useState<OrganId>('ginjal');

  // Ginjal state
  const [nephronStage, setNephronStage] = useState<1 | 2 | 3>(1);
  const [waterIntake, setWaterIntake] = useState<number>(2); // 1=Sedikit, 2=Normal, 3=Banyak
  const [saltSugar, setSaltSugar] = useState<number>(2); // 1=Rendah, 2=Normal, 3=Tinggi

  // Kulit state
  const [ambientTemp, setAmbientTemp] = useState<number>(28); // 15 - 42 C
  const [selectedNerve, setSelectedNerve] = useState<string>('S4');

  // Paru state
  const [pollutantLevel, setPollutantLevel] = useState<number>(15); // 0 - 100%
  const [breathRate, setBreathRate] = useState<16 | 28>(16);

  // Hati state
  const [heparStep, setHeparStep] = useState<'A' | 'B' | 'C'>('A');

  useEffect(() => {
    const meta = ORGAN_TABS.find((t) => t.id === activeOrgan);
    if (meta && !exploredOrgans.includes(activeOrgan)) {
      onMarkOrganExplored(activeOrgan, `${meta.station} (${meta.organ})`);
    }
  }, [activeOrgan, exploredOrgans, onMarkOrganExplored]);

  // Derived Ginjal simulation readout
  const urineVolumeMl =
    waterIntake === 1
      ? saltSugar === 3
        ? 450
        : 600
      : waterIntake === 2
      ? 1400
      : 2300;
  const urineColorHex =
    waterIntake === 1
      ? '#C68A1E'
      : waterIntake === 2
      ? '#E4C45A'
      : '#F5EBAE';
  const urineDesc =
    waterIntake === 1
      ? 'Sedikit dan kuning pekat — hormon ADH meningkat sehingga tubulus menyerap lebih banyak air kembali ke darah.'
      : waterIntake === 2
      ? 'Volume sedang dan kuning muda — keseimbangan air dan garam tubuh terjaga (homeostasis normal).'
      : 'Banyak dan jernih/pucat — hormon ADH menurun sehingga kelebihan air dibuang bersama urine.';

  // Derived Kulit simulation readout
  const skinMode: 'cold' | 'normal' | 'hot' =
    ambientTemp < 22 ? 'cold' : ambientTemp > 32 ? 'hot' : 'normal';
  const capillaryStroke = skinMode === 'hot' ? 11 : skinMode === 'cold' ? 3.5 : 6.5;
  const hairRotation = skinMode === 'cold' ? 0 : skinMode === 'hot' ? 28 : 14;
  const activeNerveInfo =
    NERVE_RECEPTORS.find((n) => n.code === selectedNerve) ?? NERVE_RECEPTORS[3];

  // Derived Paru simulation readout
  const diffusionEfficiency = Math.max(38, Math.round(100 - pollutantLevel * 0.58));

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#B69A58]">
          METABODY Interactive Product Explorer · BAB IV Subbab 4.1 (Hal. 40–51)
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#002147]">
          Eksplorasi 4 Stasiun Simulasi Sistem Ekskresi
        </h1>
        <p className="text-sm sm:text-base text-[#595959] max-w-3xl leading-relaxed">
          Pahami mekanisme biologis, variabel manipulasi, hubungan sebab-akibat, 16 gangguan organ, serta rasional pedagogis POE di balik setiap stasiun produk METABODY Anda.
        </p>
      </header>

      {/* Organ Selector Tabs */}
      <nav aria-label="Pilih stasiun organ METABODY" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {ORGAN_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeOrgan === tab.id;
          const isExplored = exploredOrgans.includes(tab.id);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveOrgan(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`p-4 text-left rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] ${
                isActive
                  ? 'bg-[#002147] text-white border-[#002147]'
                  : 'bg-white text-[#00152E] border-[#E7E5DF] hover:border-[#B69A58]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-[#B69A58]' : 'text-[#002147]'}`}
                />
                {isExplored && (
                  <CheckCircle2
                    className={`w-4 h-4 ${isActive ? 'text-[#B69A58]' : 'text-[#1f6b45]'}`}
                  />
                )}
              </div>
              <p className="font-serif text-base font-bold">{tab.station}</p>
              <p
                className={`text-xs mt-0.5 ${
                  isActive ? 'text-white/75' : 'text-[#595959]'
                }`}
              >
                Organ {tab.organ}
              </p>
            </button>
          );
        })}
      </nav>

      {/* ==================== 1. NEPHRON CORE (GINJAL) ==================== */}
      {activeOrgan === 'ginjal' && (
        <div className="space-y-6">
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E7E5DF]">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  STASIUN 01 · NEPHRON CORE (GINJAL) · BAB II HAL. 18–19
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#002147] mt-1">
                  Simulasi Pembentukan Urine &amp; Pemilahan 6 Zat di Nefron
                </h2>
              </div>
              <span className="text-xs text-[#595959]">
                Prediksi Kasus: Rafi bermain bola 2 jam &amp; kurang minum
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive SVG Stage */}
              <div className="lg:col-span-7 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg p-4 space-y-3">
                <svg
                  viewBox="0 0 560 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram interaktif nefron dan gelas ukur urine"
                >
                  {/* Glomerulus & Kapsula Bowman */}
                  <circle
                    cx="95"
                    cy="95"
                    r="42"
                    fill={nephronStage === 1 ? '#002147' : '#FFFFFF'}
                    stroke="#002147"
                    strokeWidth="2.5"
                  />
                  <circle cx="95" cy="95" r="22" fill="#B5382A" opacity="0.88" />
                  <text
                    x="95"
                    y="156"
                    textAnchor="middle"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    1. Glomerulus
                  </text>
                  <text x="95" y="170" textAnchor="middle" fill="#595959" fontSize="9.5">
                    Filtrasi → Urine Primer
                  </text>

                  {/* Tubulus Proksimal & Lengkung Henle */}
                  <path
                    d="M137 95 C185 95, 185 60, 235 60 C275 60, 275 135, 240 135 C205 135, 205 190, 255 190"
                    fill="none"
                    stroke={nephronStage === 2 ? '#B69A58' : '#002147'}
                    strokeWidth={nephronStage === 2 ? '11' : '7'}
                    strokeLinecap="round"
                  />
                  <text
                    x="238"
                    y="45"
                    textAnchor="middle"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    2. Tubulus Proksimal
                  </text>
                  <text x="238" y="212" textAnchor="middle" fill="#595959" fontSize="9.5">
                    Reabsorpsi → Urine Sekunder
                  </text>

                  {/* Tubulus Distal & Kolektivus */}
                  <path
                    d="M255 190 C310 190, 310 95, 355 95 L385 95 L385 215"
                    fill="none"
                    stroke={nephronStage === 3 ? '#B69A58' : '#002147'}
                    strokeWidth={nephronStage === 3 ? '11' : '7'}
                    strokeLinecap="round"
                  />
                  <text
                    x="355"
                    y="75"
                    textAnchor="middle"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    3. Tubulus Distal
                  </text>
                  <text x="355" y="236" textAnchor="middle" fill="#595959" fontSize="9.5">
                    Augmentasi → Urine Sesungguhnya
                  </text>

                  {/* Urine Output Beaker */}
                  <rect
                    x="435"
                    y="65"
                    width="95"
                    height="150"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#002147"
                    strokeWidth="2"
                  />
                  {/* Liquid Level */}
                  <rect
                    x="438"
                    y={212 - Math.round((urineVolumeMl / 2500) * 130)}
                    width="89"
                    height={Math.round((urineVolumeMl / 2500) * 130)}
                    rx="3"
                    fill={urineColorHex}
                  />
                  <text
                    x="482"
                    y="52"
                    textAnchor="middle"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Gelas Ukur Urine
                  </text>
                  <text
                    x="482"
                    y="234"
                    textAnchor="middle"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    ~{urineVolumeMl} mL/hari
                  </text>
                  <text x="482" y="249" textAnchor="middle" fill="#595959" fontSize="9.5">
                    {waterIntake === 1
                      ? 'Kuning Pekat'
                      : waterIntake === 2
                      ? 'Kuning Muda'
                      : 'Jernih / Pucat'}
                  </text>
                </svg>

                {/* Active Stage Caption */}
                <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md text-xs sm:text-sm text-[#00152E]">
                  {nephronStage === 1 && (
                    <p>
                      <strong>Tahap 1 — Filtrasi (Glomerulus):</strong> Menyaring darah menghasilkan <em>urine primer</em>. <strong>Sel darah merah &amp; protein</strong> tertahan di darah karena ukuran molekulnya besar; air, glukosa, garam, dan urea lolos.
                    </p>
                  )}
                  {nephronStage === 2 && (
                    <p>
                      <strong>Tahap 2 — Reabsorpsi (Tubulus Proksimal):</strong> Menyerap kembali zat berguna membentuk <em>urine sekunder</em>. <strong>Glukosa diserap 100%</strong> kembali ke darah, bersama sebagian besar air dan garam mineral sesuai kebutuhan.
                    </p>
                  )}
                  {nephronStage === 3 && (
                    <p>
                      <strong>Tahap 3 — Augmentasi (Tubulus Distal &amp; Kolektivus):</strong> Penambahan zat sisa (urea, ion H⁺, obat) menghasilkan <em>urine sesungguhnya</em> yang dialirkan menuju ureter dan kandung kemih.
                    </p>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#002147] mb-2">
                    Pilih Tahap Nefron untuk Diamati:
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        [1, '1. Filtrasi'],
                        [2, '2. Reabsorpsi'],
                        [3, '3. Augmentasi'],
                      ] as Array<[1 | 2 | 3, string]>
                    ).map(([st, label]) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setNephronStage(st)}
                        className={`px-2.5 py-2 text-xs font-semibold rounded-md border transition-colors ${
                          nephronStage === st
                            ? 'bg-[#002147] text-white border-[#002147]'
                            : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="water-slider" className="font-semibold text-[#002147]">
                      Asupan Air Minum
                    </label>
                    <span className="font-mono text-[#B69A58] font-semibold">
                      {waterIntake === 1 ? 'Sedikit' : waterIntake === 2 ? 'Normal' : 'Banyak'}
                    </span>
                  </div>
                  <input
                    id="water-slider"
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={waterIntake}
                    onChange={(e) => setWaterIntake(Number(e.target.value))}
                    className="w-full accent-[#002147]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <label htmlFor="salt-slider" className="font-semibold text-[#002147]">
                      Kadar Garam &amp; Gula
                    </label>
                    <span className="font-mono text-[#B69A58] font-semibold">
                      {saltSugar === 1 ? 'Rendah' : saltSugar === 2 ? 'Normal' : 'Tinggi'}
                    </span>
                  </div>
                  <input
                    id="salt-slider"
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={saltSugar}
                    onChange={(e) => setSaltSugar(Number(e.target.value))}
                    className="w-full accent-[#002147]"
                  />
                </div>

                <div className="p-4 bg-[#002147] text-white rounded-md space-y-1.5 text-xs sm:text-sm">
                  <p className="text-[#B69A58] font-semibold text-xs">
                    HUBUNGAN SEBAB–AKIBAT REAL-TIME
                  </p>
                  <p className="leading-relaxed">{urineDesc}</p>
                  {saltSugar === 3 && (
                    <p className="text-xs text-[#F5EBAE] pt-1">
                      Catatan: Konsumsi garam tinggi memicu rasa haus dan retensi air; kelebihan gula ekstrem berisiko gagal diserap penuh (indikasi diabetes melitus).
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 6-Substance Fate Table */}
            <div className="pt-4 border-t border-[#E7E5DF]">
              <p className="text-xs font-semibold text-[#002147] mb-2">
                Pemilahan 6 Zat di Nephron Core (BAB IV hal. 44–45)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                {[
                  { zat: 'Sel Darah Merah', fate: 'Tertahan di Glomerulus' },
                  { zat: 'Protein', fate: 'Tertahan di Glomerulus' },
                  { zat: 'Glukosa', fate: 'Diserap 100% (Reabsorpsi)' },
                  { zat: 'Air (H₂O)', fate: 'Sebagian besar diserap, sisa keluar' },
                  { zat: 'Garam Mineral', fate: 'Diatur sesuai homeostasis' },
                  { zat: 'Urea', fate: 'Dibuang lewat Urine' },
                ].map((item) => (
                  <div key={item.zat} className="p-3 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md">
                    <p className="font-semibold text-[#002147]">{item.zat}</p>
                    <p className="text-[#595959] mt-1">{item.fate}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <OrganMetaCards
            anatomy="Korteks (lapisan luar berisi glomerulus), Medula (tubulus & lengkung Henle), Pelvis renalis (penampung sementara), Ureter, Kandung kemih, dan Uretra."
            disorders={[
              'Nefritis — radang glomerulus akibat infeksi bakteri (Streptococcus).',
              'Batu Ginjal — endapan garam kalsium/asam urat karena kurang minum.',
              'Albuminuria — kerusakan filtrasi glomerulus sehingga protein lolos ke urine.',
              'Diabetes Melitus — glukosa ditemukan dalam urine akibat gangguan insulin/reabsorpsi.',
            ]}
            poeRationale="Siswa mengunci prediksi kondisi urine Rafi (kurang minum setelah main bola), menggeser slider air/garam-gula untuk mengamati gelas ukur, lalu membandingkan prediksi dengan fakta ADH & reabsorpsi."
          />
        </div>
      )}

      {/* ==================== 2. DERMIS SHIELD (KULIT) ==================== */}
      {activeOrgan === 'kulit' && (
        <div className="space-y-6">
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E7E5DF]">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  STASIUN 02 · DERMIS SHIELD (KULIT) · BAB IV HAL. 46–47 &amp; REVISI HAL. 56
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#002147] mt-1">
                  Simulasi Termoregulasi Suhu 15–42°C &amp; Revisi 5 Reseptor Saraf
                </h2>
              </div>
              <span className="text-xs text-[#595959]">
                Menjawab miskonsepsi pengeluaran keringat (Dahlina dkk., 2019)
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive Skin Cross-Section SVG */}
              <div className="lg:col-span-7 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg p-4 space-y-3">
                <svg
                  viewBox="0 0 560 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Penampang kulit interaktif dengan kapiler, kelenjar keringat, rambut, dan 5 reseptor saraf"
                >
                  {/* Epidermis */}
                  <rect x="20" y="68" width="520" height="36" fill="#E9C7A8" stroke="#002147" strokeWidth="1.5" />
                  <text x="34" y="90" fill="#002147" fontSize="10" fontWeight="700">
                    EPIDERMIS
                  </text>

                  {/* Dermis */}
                  <rect x="20" y="104" width="520" height="112" fill="#F5DFC9" stroke="#002147" strokeWidth="1.5" />
                  <text x="34" y="124" fill="#002147" fontSize="10" fontWeight="700">
                    DERMIS
                  </text>

                  {/* Hipodermis */}
                  <rect x="20" y="216" width="520" height="46" fill="#F2E2A4" stroke="#002147" strokeWidth="1.5" />
                  <text x="34" y="242" fill="#002147" fontSize="10" fontWeight="700">
                    HIPODERMIS (Jaringan Lemak)
                  </text>

                  {/* Sweat Gland & Pore */}
                  <path
                    d="M175 190 C162 185, 188 175, 175 166 C165 158, 175 130, 175 68"
                    fill="none"
                    stroke="#2B6CB0"
                    strokeWidth="4"
                  />
                  <text x="175" y="208" textAnchor="middle" fill="#002147" fontSize="9.5" fontWeight="600">
                    Kelenjar Keringat
                  </text>

                  {/* Sweat droplets when hot */}
                  {skinMode === 'hot' && (
                    <g fill="#2B6CB0">
                      <circle cx="170" cy="54" r="4" />
                      <circle cx="182" cy="44" r="3.5" />
                      <circle cx="164" cy="38" r="3" />
                      <text x="175" y="24" textAnchor="middle" fill="#2B6CB0" fontSize="10" fontWeight="700">
                        Keringat menguap (serap panas)
                      </text>
                    </g>
                  )}

                  {/* Hair follicle with dynamic angle */}
                  <g transform={`translate(285, 68) rotate(${hairRotation})`}>
                    <line x1="0" y1="95" x2="0" y2="-44" stroke="#00152E" strokeWidth="4.5" strokeLinecap="round" />
                  </g>
                  <text x="285" y="182" textAnchor="middle" fill="#002147" fontSize="9.5" fontWeight="600">
                    Rambut ({skinMode === 'cold' ? 'Berdiri' : skinMode === 'hot' ? 'Rebah' : 'Normal'})
                  </text>

                  {/* Blood Capillary with dynamic width (Vasodilation vs Vasoconstriction) */}
                  <path
                    d="M65 168 C135 155, 225 162, 315 150 C395 140, 455 156, 520 150"
                    fill="none"
                    stroke="#C0392B"
                    strokeWidth={capillaryStroke}
                    strokeLinecap="round"
                  />
                  <text x="34" y="144" textAnchor="start" fill="#8a3b2b" fontSize="9.5" fontWeight="700">
                    Kapiler: {skinMode === 'hot' ? 'Vasodilatasi' : skinMode === 'cold' ? 'Vasokonstriksi' : 'Normal'}
                  </text>

                  {/* 5 Revised Nerve Receptor Hotspots (S1 - S5) */}
                  {[
                    { code: 'S1', x: 350, y: 120 },
                    { code: 'S2', x: 398, y: 185 },
                    { code: 'S3', x: 452, y: 194 },
                    { code: 'S4', x: 486, y: 124 },
                    { code: 'S5', x: 520, y: 92 },
                  ].map((pt) => {
                    const isPicked = selectedNerve === pt.code;
                    return (
                      <g
                        key={pt.code}
                        onClick={() => setSelectedNerve(pt.code)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isPicked ? 13 : 10}
                          fill={isPicked ? '#002147' : '#B69A58'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={pt.x}
                          y={pt.y + 3.5}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="9"
                          fontWeight="700"
                        >
                          {pt.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Nerve Receptor Inspector */}
                <div className="p-3.5 bg-white border border-[#E7E5DF] rounded-md text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center gap-1.5 mb-2">
                    <span className="font-semibold text-[#002147] mr-1">
                      Revisi 5 Reseptor Saraf (Tabel 4.6):
                    </span>
                    {NERVE_RECEPTORS.map((n) => (
                      <button
                        key={n.code}
                        type="button"
                        onClick={() => setSelectedNerve(n.code)}
                        className={`px-2 py-0.5 rounded font-mono text-xs border ${
                          selectedNerve === n.code
                            ? 'bg-[#002147] text-white border-[#002147]'
                            : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF]'
                        }`}
                      >
                        {n.code}
                      </button>
                    ))}
                  </div>
                  <p className="text-[#00152E]">
                    <strong>
                      {activeNerveInfo.code} — {activeNerveInfo.name}:
                    </strong>{' '}
                    {activeNerveInfo.role}
                  </p>
                </div>
              </div>

              {/* Temperature Slider & Cause-Effect Readout */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md space-y-3">
                  <div className="flex justify-between items-baseline">
                    <label htmlFor="temp-slider" className="text-xs font-semibold text-[#002147]">
                      Suhu Lingkungan (15°C – 42°C)
                    </label>
                    <span
                      data-testid="dermis-temp-value"
                      className="font-mono tabular-nums text-2xl font-bold text-[#002147]"
                    >
                      {ambientTemp}°C
                    </span>
                  </div>
                  <input
                    id="temp-slider"
                    type="range"
                    min={15}
                    max={42}
                    step={1}
                    value={ambientTemp}
                    onChange={(e) => setAmbientTemp(Number(e.target.value))}
                    className="w-full accent-[#002147]"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#595959]">
                    <span>15°C (Dingin &lt;22°C)</span>
                    <span>27°C (Normal)</span>
                    <span>42°C (Panas &gt;32°C)</span>
                  </div>
                </div>

                <div className="p-5 bg-[#002147] text-white rounded-lg space-y-2.5 text-sm">
                  <p
                    data-testid="dermis-mode-label"
                    className="text-xs font-mono text-[#B69A58] font-semibold"
                  >
                    STATUS TERMOREGULASI:{' '}
                    {skinMode === 'hot'
                      ? 'SUHU PANAS (>32°C) — VASODILATASI'
                      : skinMode === 'cold'
                      ? 'SUHU DINGIN (<22°C) — VASOKONSTRIKSI'
                      : 'SUHU NORMAL (22–32°C) — HOMEOSTASIS'}
                  </p>
                  {skinMode === 'hot' && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                      <li>• Pembuluh kapiler melebar (<strong>vasodilatasi</strong>) membawa panas ke permukaan kulit.</li>
                      <li>• Kelenjar sudorifera aktif mengeluarkan keringat (air, garam mineral, sedikit urea).</li>
                      <li>• Penguapan keringat menyerap panas permukaan tubuh; rambut rebah.</li>
                    </ul>
                  )}
                  {skinMode === 'cold' && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                      <li>• Pembuluh kapiler menyempit (<strong>vasokonstriksi</strong>) mengurangi pelepasan panas.</li>
                      <li>• Pengeluaran keringat berkurang drastis/berhenti.</li>
                      <li>• Otot penegak rambut berkontraksi sehingga rambut berdiri memerangkap udara hangat.</li>
                    </ul>
                  )}
                  {skinMode === 'normal' && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-white/90">
                      <li>• Diameter kapiler normal, aliran darah stabil.</li>
                      <li>• Kelenjar keringat dalam kondisi basal menjaga suhu tubuh ~37°C.</li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </section>

          <OrganMetaCards
            anatomy="Epidermis (lapisan pelindung terluar), Dermis (kapiler darah, kelenjar keringat/sudorifera, kelenjar minyak, folikel rambut, 5 reseptor saraf S1–S5), dan Hipodermis (jaringan lemak penyimpan panas)."
            disorders={[
              'Jerawat — penyumbatan pori oleh minyak (sebum) dan sel kulit mati.',
              'Biang Keringat — tersumbatnya saluran kelenjar keringat menimbulkan bintil merah.',
              'Eksim — peradangan kulit yang terasa gatal, kering, dan kemerahan.',
              'Panu — infeksi jamur pada epidermis akibat kulit lembap.',
            ]}
            poeRationale="Siswa memprediksi respons kulit pada suhu 38°C, menggeser slider suhu ke zona panas (>32°C) dan dingin (<22°C) untuk mengamati perubahan diameter kapiler, keringat, dan rambut, lalu membandingkan prediksi vs fakta."
          />
        </div>
      )}

      {/* ==================== 3. ALVEOLI AIRWAY (PARU-PARU) ==================== */}
      {activeOrgan === 'paru' && (
        <div className="space-y-6">
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E7E5DF]">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  STASIUN 03 · ALVEOLI AIRWAY (PARU-PARU) · BAB II HAL. 19; BAB IV HAL. 48
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#002147] mt-1">
                  Simulasi Difusi Gas Alveolus, Polutan &amp; Komposisi Udara
                </h2>
              </div>
              <span className="text-xs text-[#595959]">
                Zat ekskresi paru-paru: CO₂ dan uap air (H₂O)
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* SVG Alveolus & Bar Chart */}
              <div className="lg:col-span-7 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg p-4 space-y-4">
                <svg
                  viewBox="0 0 560 230"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram difusi O2 dan CO2 di alveolus dan kapiler darah"
                >
                  {/* Alveolus Sac */}
                  <circle
                    cx="180"
                    cy="115"
                    r="76"
                    fill="#FFFFFF"
                    stroke="#002147"
                    strokeWidth="2.5"
                  />
                  {/* Pollutant Soot Overlay */}
                  <circle
                    cx="180"
                    cy="115"
                    r="74"
                    fill="#333333"
                    opacity={(pollutantLevel / 100) * 0.45}
                  />
                  <text x="180" y="96" textAnchor="middle" fill="#002147" fontSize="12" fontWeight="700">
                    KANTONG ALVEOLUS
                  </text>
                  <text x="180" y="116" textAnchor="middle" fill="#595959" fontSize="10.5">
                    Efisiensi Difusi: {diffusionEfficiency}%
                  </text>
                  <text x="180" y="134" textAnchor="middle" fill="#8a3b2b" fontSize="10">
                    Jelaga Polutan: {pollutantLevel}%
                  </text>

                  {/* Blood Capillary beside Alveolus */}
                  <path
                    d="M275 35 L275 195"
                    stroke="#B5382A"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                  <text
                    x="335"
                    y="75"
                    fill="#002147"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Kapiler Darah
                  </text>

                  {/* O2 Arrow (Alveolus -> Blood) */}
                  <line x1="230" y1="92" x2="275" y2="92" stroke="#1f6b45" strokeWidth="3" />
                  <polygon points="273,86 283,92 273,98" fill="#1f6b45" />
                  <text x="335" y="100" fill="#1f6b45" fontSize="10.5" fontWeight="700">
                    O₂ berdifusi masuk darah
                  </text>

                  {/* CO2 + H2O Arrow (Blood -> Alveolus) */}
                  <line x1="275" y1="138" x2="230" y2="138" stroke="#002147" strokeWidth="3" />
                  <polygon points="232,132 222,138 232,144" fill="#002147" />
                  <text x="335" y="142" fill="#002147" fontSize="10.5" fontWeight="700">
                    CO₂ &amp; H₂O keluar (ekskresi)
                  </text>

                  <text x="335" y="172" fill="#595959" fontSize="10">
                    Laju Napas: {breathRate} kali/menit ({breathRate === 16 ? 'Istirahat' : 'Aktif/Olahraga'})
                  </text>
                </svg>

                {/* Inspiration vs Expiration Composition Table */}
                <div className="p-4 bg-white border border-[#E7E5DF] rounded-md space-y-2.5">
                  <p className="text-xs font-semibold text-[#002147]">
                    Perbandingan Komposisi Udara Inspirasi vs Ekspirasi (Indikator Membandingkan &amp; Menafsirkan)
                  </p>
                  <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                    <div className="p-2.5 bg-[#F8F7F2] rounded">
                      <p className="text-[#595959] font-sans">Oksigen (O₂)</p>
                      <p className="text-[#002147] font-bold mt-0.5">21% → 16%</p>
                      <p className="text-[11px] font-sans text-[#595959]">Diserap untuk respirasi sel</p>
                    </div>
                    <div className="p-2.5 bg-[#F8F7F2] rounded">
                      <p className="text-[#595959] font-sans">Karbon Dioksida (CO₂)</p>
                      <p className="text-[#002147] font-bold mt-0.5">0,04% → 4%</p>
                      <p className="text-[11px] font-sans text-[#595959]">Naik ~100× (diekskresikan)</p>
                    </div>
                    <div className="p-2.5 bg-[#F8F7F2] rounded">
                      <p className="text-[#595959] font-sans">Nitrogen (N₂)</p>
                      <p className="text-[#002147] font-bold mt-0.5">~78% → ~78%</p>
                      <p className="text-[11px] font-sans text-[#595959]">Relatif tetap</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="lg:col-span-5 space-y-5">
                <div className="p-4 bg-[#F8F7F2] border border-[#E7E5DF] rounded-md space-y-2">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="pollutant-slider" className="font-semibold text-[#002147]">
                      Paparan Polutan / Asap Rokok
                    </label>
                    <span className="font-mono font-semibold text-[#8a3b2b]">
                      {pollutantLevel}%
                    </span>
                  </div>
                  <input
                    id="pollutant-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={pollutantLevel}
                    onChange={(e) => setPollutantLevel(Number(e.target.value))}
                    className="w-full accent-[#002147]"
                  />
                  <p className="text-xs text-[#595959]">
                    Semakin tinggi polutan, jelaga menempel di dinding tipis alveolus sehingga menghambat difusi O₂ dan CO₂.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#002147] mb-2">
                    Laju Pernapasan (Frekuensi Napas):
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBreathRate(16)}
                      className={`p-3 text-left rounded-md border text-xs ${
                        breathRate === 16
                          ? 'bg-[#002147] text-white border-[#002147]'
                          : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF]'
                      }`}
                    >
                      <p className="font-mono font-bold text-sm">16 kali/menit</p>
                      <p className="opacity-80 mt-0.5">Kondisi Istirahat</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBreathRate(28)}
                      className={`p-3 text-left rounded-md border text-xs ${
                        breathRate === 28
                          ? 'bg-[#002147] text-white border-[#002147]'
                          : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF]'
                      }`}
                    >
                      <p className="font-mono font-bold text-sm">28 kali/menit</p>
                      <p className="opacity-80 mt-0.5">Aktivitas / Olahraga</p>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-[#002147] text-white rounded-md text-xs sm:text-sm space-y-1.5">
                  <p className="text-xs font-mono text-[#B69A58] font-semibold">
                    ANALISIS SEBAB–AKIBAT
                  </p>
                  <p className="leading-relaxed">
                    Pada laju <strong>{breathRate} kali/menit</strong> dan polutan <strong>{pollutantLevel}%</strong>, efisiensi difusi gas berada pada <strong>{diffusionEfficiency}%</strong>.{' '}
                    {breathRate === 28
                      ? 'Aktivitas fisik meningkatkan respirasi seluler sehingga produksi CO₂ dan uap air meningkat dan harus segera dikeluarkan lewat ekspirasi.'
                      : 'Pada kondisi istirahat, pengeluaran CO₂ dan H₂O berlangsung stabil.'}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <OrganMetaCards
            anatomy="Rongga hidung, Trakea, Bronkus, Bronkiolus, Alveolus (dinding sangat tipis dikelilingi kapiler darah), dan Diafragma."
            disorders={[
              'Asma — penyempitan saluran napas akibat alergi atau polutan.',
              'Pneumonia — peradangan alveolus yang terisi cairan/nanah.',
              'Tuberkulosis (TBC) — infeksi bakteri Mycobacterium tuberculosis pada paru-paru.',
              'Emfisema — kerusakan dinding alveolus (sering akibat asap rokok) menurunkan luas difusi.',
            ]}
            poeRationale="Siswa membandingkan data udara inspirasi vs ekspirasi (21%→16% O₂; 0,04%→4% CO₂), lalu memanipulasi polutan dan laju napas 16 vs 28 kali/menit untuk melihat efek nyata terhadap difusi alveolus."
          />
        </div>
      )}

      {/* ==================== 4. HEPAR LAB (HATI) ==================== */}
      {activeOrgan === 'hati' && (
        <div className="space-y-6">
          <section className="bg-white border border-[#E7E5DF] rounded-lg p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E7E5DF]">
              <div>
                <p className="text-xs font-mono text-[#B69A58] font-semibold">
                  STASIUN 04 · HEPAR LAB (HATI) · BAB II HAL. 19–20; BAB IV HAL. 49–50
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#002147] mt-1">
                  Simulasi 3 Langkah A → B → C: Perombakan Eritrosit &amp; Siklus Urea
                </h2>
              </div>
              <span className="text-xs text-[#595959]">
                Menunjukkan keterkaitan langsung Hati → Darah → Ginjal
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Interactive Sequential Diagram */}
              <div className="lg:col-span-7 bg-[#F8F7F2] border border-[#E7E5DF] rounded-lg p-4 space-y-3">
                <svg
                  viewBox="0 0 560 250"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram 3 langkah perombakan eritrosit dan pembentukan urea di hati"
                >
                  {/* Step A Box */}
                  <rect
                    x="15"
                    y="28"
                    width="158"
                    height="185"
                    rx="8"
                    fill={heparStep === 'A' ? '#002147' : '#FFFFFF'}
                    stroke="#002147"
                    strokeWidth="2"
                  />
                  <text
                    x="94"
                    y="55"
                    textAnchor="middle"
                    fill="#B69A58"
                    fontSize="11"
                    fontWeight="700"
                  >
                    LANGKAH A
                  </text>
                  <text
                    x="94"
                    y="78"
                    textAnchor="middle"
                    fill={heparStep === 'A' ? '#FFFFFF' : '#002147'}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    Eritrosit Tua (Hb)
                  </text>
                  <text
                    x="94"
                    y="108"
                    textAnchor="middle"
                    fill={heparStep === 'A' ? '#E7E5DF' : '#595959'}
                    fontSize="10"
                  >
                    dirombak di sel hati
                  </text>
                  <text
                    x="94"
                    y="138"
                    textAnchor="middle"
                    fill={heparStep === 'A' ? '#B69A58' : '#002147'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    → Globin (protein)
                  </text>
                  <text
                    x="94"
                    y="160"
                    textAnchor="middle"
                    fill={heparStep === 'A' ? '#B69A58' : '#002147'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    → Heme
                  </text>

                  <line x1="173" y1="120" x2="196" y2="120" stroke="#B69A58" strokeWidth="2.5" />
                  <polygon points="194,115 203,120 194,125" fill="#B69A58" />

                  {/* Step B Box */}
                  <rect
                    x="203"
                    y="28"
                    width="158"
                    height="185"
                    rx="8"
                    fill={heparStep === 'B' ? '#002147' : '#FFFFFF'}
                    stroke="#002147"
                    strokeWidth="2"
                  />
                  <text
                    x="282"
                    y="55"
                    textAnchor="middle"
                    fill="#B69A58"
                    fontSize="11"
                    fontWeight="700"
                  >
                    LANGKAH B
                  </text>
                  <text
                    x="282"
                    y="78"
                    textAnchor="middle"
                    fill={heparStep === 'B' ? '#FFFFFF' : '#002147'}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    Pengolahan Heme
                  </text>
                  <text
                    x="282"
                    y="110"
                    textAnchor="middle"
                    fill={heparStep === 'B' ? '#E7E5DF' : '#595959'}
                    fontSize="10"
                  >
                    → Zat Besi (Fe) ke
                  </text>
                  <text
                    x="282"
                    y="125"
                    textAnchor="middle"
                    fill={heparStep === 'B' ? '#E7E5DF' : '#595959'}
                    fontSize="10"
                  >
                    sumsum tulang
                  </text>
                  <text
                    x="282"
                    y="156"
                    textAnchor="middle"
                    fill={heparStep === 'B' ? '#B69A58' : '#002147'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    → Biliverdin → Bilirubin
                  </text>
                  <text
                    x="282"
                    y="174"
                    textAnchor="middle"
                    fill={heparStep === 'B' ? '#E7E5DF' : '#595959'}
                    fontSize="9.5"
                  >
                    (empedu → usus)
                  </text>

                  <line x1="361" y1="120" x2="384" y2="120" stroke="#B69A58" strokeWidth="2.5" />
                  <polygon points="382,115 391,120 382,125" fill="#B69A58" />

                  {/* Step C Box */}
                  <rect
                    x="391"
                    y="28"
                    width="154"
                    height="185"
                    rx="8"
                    fill={heparStep === 'C' ? '#002147' : '#FFFFFF'}
                    stroke="#002147"
                    strokeWidth="2"
                  />
                  <text
                    x="468"
                    y="55"
                    textAnchor="middle"
                    fill="#B69A58"
                    fontSize="11"
                    fontWeight="700"
                  >
                    LANGKAH C
                  </text>
                  <text
                    x="468"
                    y="78"
                    textAnchor="middle"
                    fill={heparStep === 'C' ? '#FFFFFF' : '#002147'}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    Detoksifikasi NH₃
                  </text>
                  <text
                    x="468"
                    y="112"
                    textAnchor="middle"
                    fill={heparStep === 'C' ? '#E7E5DF' : '#595959'}
                    fontSize="10"
                  >
                    NH₃ (beracun) + CO₂
                  </text>
                  <text
                    x="468"
                    y="142"
                    textAnchor="middle"
                    fill={heparStep === 'C' ? '#B69A58' : '#002147'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    → Urea (lebih aman)
                  </text>
                  <text
                    x="468"
                    y="168"
                    textAnchor="middle"
                    fill={heparStep === 'C' ? '#E7E5DF' : '#595959'}
                    fontSize="9.5"
                  >
                    Darah → Ginjal → Urine
                  </text>
                </svg>
              </div>

              {/* Step Controls */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold text-[#002147]">
                  Jalankan Urutan Proses Hepatocyte (A → B → C):
                </p>
                <div className="space-y-2.5">
                  {(
                    [
                      ['A', 'Langkah A — Pemecahan Hemoglobin Eritrosit Tua'],
                      ['B', 'Langkah B — Daur Ulang Fe & Pembentukan Bilirubin'],
                      ['C', 'Langkah C — Pengubahan Amonia → Urea → Ginjal'],
                    ] as Array<['A' | 'B' | 'C', string]>
                  ).map(([step, label]) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setHeparStep(step)}
                      className={`w-full text-left px-4 py-3 rounded-md border text-xs sm:text-sm font-medium transition-colors ${
                        heparStep === step
                          ? 'bg-[#002147] text-white border-[#002147]'
                          : 'bg-[#F8F7F2] text-[#002147] border-[#E7E5DF] hover:border-[#B69A58]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="p-4 bg-[#002147] text-white rounded-md text-xs sm:text-sm leading-relaxed">
                  {heparStep === 'A' &&
                    'Sel darah merah tua (±120 hari) dirombak di hati. Hemoglobin dipisahkan menjadi globin (dipakai ulang untuk sintesis protein) dan gugus heme.'}
                  {heparStep === 'B' &&
                    'Heme dipecah menjadi zat besi (Fe) yang dikirim ke sumsum tulang untuk membentuk eritrosit baru, serta biliverdin yang diubah menjadi bilirubin (zat warna empedu → usus → memberi warna feses/urine). Menjawab kesalahan terbanyak pada Dahlina dkk. (2019).'}
                  {heparStep === 'C' &&
                    'Amonia (NH₃) hasil metabolisme protein bersifat toksik. Hati menggabungkan NH₃ + CO₂ menjadi urea yang jauh lebih aman, lalu diangkut darah menuju ginjal untuk dibuang bersama urine.'}
                </div>
              </div>
            </div>
          </section>

          <OrganMetaCards
            anatomy="Lobus kanan & kiri, Sel hepatosit (tempat perombakan & detoksifikasi), Vena porta hepatika, Arteri hepatika, Kantong empedu, dan Saluran empedu menuju usus."
            disorders={[
              'Hepatitis — peradangan sel hati akibat virus (A, B, C) atau toksin.',
              'Sirosis Hati — pengerasan jaringan parut akibat kerusakan kronis.',
              'Penyakit Kuning (Jaundice) — penumpukan bilirubin dalam darah membuat kulit & mata menguning.',
              'Batu Empedu — pengerasan kolesterol/bilirubin menyumbat saluran empedu.',
            ]}
            poeRationale="Siswa memprediksi nasib bilirubin bila saluran empedu tersumbat (penyakit kuning), menjalankan langkah berurutan A→B→C agar melihat hubungan hati dan ginjal secara utuh, lalu menguji pemahamannya di kuis."
          />
        </div>
      )}
    </div>
  );
};

interface OrganMetaCardsProps {
  anatomy: string;
  disorders: string[];
  poeRationale: string;
}

const OrganMetaCards: React.FC<OrganMetaCardsProps> = ({
  anatomy,
  disorders,
  poeRationale,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
      <p className="text-xs font-mono text-[#B69A58] font-semibold">STRUKTUR ANATOMI (INFO ORGAN)</p>
      <p className="text-xs sm:text-sm text-[#00152E] leading-relaxed">{anatomy}</p>
    </div>
    <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
      <p className="text-xs font-mono text-[#B69A58] font-semibold">4 GANGGUAN KESEHATAN</p>
      <ul className="space-y-1.5 text-xs text-[#595959]">
        {disorders.map((d, i) => (
          <li key={i} className="leading-relaxed">
            • {d}
          </li>
        ))}
      </ul>
    </div>
    <div className="bg-white border border-[#E7E5DF] rounded-lg p-5 space-y-2">
      <div className="flex items-center gap-1.5">
        <Info className="w-3.5 h-3.5 text-[#B69A58]" />
        <p className="text-xs font-mono text-[#B69A58] font-semibold">RASIONAL DESAIN POE</p>
      </div>
      <p className="text-xs sm:text-sm text-[#00152E] leading-relaxed">{poeRationale}</p>
    </div>
  </div>
);
