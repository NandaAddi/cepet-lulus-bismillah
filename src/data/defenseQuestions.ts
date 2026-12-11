import type { TopicArea } from '../types/thesis';
import type { ConceptRule } from '../utils/statistics';

export type ExaminerId = 'theoretical' | 'methodology' | 'critical';

export interface ExaminerProfile {
  id: ExaminerId;
  code: string;
  name: string;
  title: string;
  focusAreas: string[];
  personaPrompt: string;
}

export interface DefenseQuestion {
  id: string;
  number: number;
  examinerId: ExaminerId;
  difficulty: 1 | 2 | 3;
  topic: TopicArea;
  citation: string;
  question: string;
  requiredConcepts: ConceptRule[];
  idealAnswer: string;
  followUpQuestion: string;
}

export const EXAMINERS: ExaminerProfile[] = [
  {
    id: 'theoretical',
    code: 'PENGUJI 01',
    name: 'The Theoretical Examiner',
    title: 'Penguji Landasan Teori, Kebaruan & Teknologi Pendidikan',
    focusAreas: [
      'Landasan teori (Piaget, Mayer, POE, Prensky, Garris)',
      'Penelitian terdahulu & Research Gap',
      'Kebaruan (Novelty) produk',
      'Konsep game simulasi vs multimedia biasa',
      'Relevansi kawasan Teknologi Pendidikan',
    ],
    personaPrompt:
      'Menguji kedalaman konseptual, ketepatan rujukan tokoh/meta-analisis, serta posisi keilmuan METABODY dalam Teknologi Pendidikan.',
  },
  {
    id: 'methodology',
    code: 'PENGUJI 02',
    name: 'The Methodology Examiner',
    title: 'Penguji R&D, Alessi & Trollip, Instrumen & Statistik',
    focusAreas: [
      'R&D & model Alessi & Trollip vs ADDIE/4-D',
      'Subjek, lokasi & instrumen (angket & 20 soal C2)',
      'Uji alpha, revisi 5 saraf kulit & uji beta',
      'Desain One-Group Pretest-Posttest',
      'Shapiro-Wilk, Wilcoxon, Effect Size r, N-Gain 0,52 vs 0,47',
    ],
    personaPrompt:
      'Menguji ketepatan prosedur metodologis, dasar pengambilan keputusan uji statistik, dan ketelitian angka 27 vs 24 siswa.',
  },
  {
    id: 'critical',
    code: 'PENGUJI 03',
    name: 'The Critical Examiner',
    title: 'Penguji Kritis, Validitas Kesimpulan & Jebakan Akademik',
    focusAreas: [
      '7 keterbatasan penelitian & kejujuran akademik',
      'Ancaman validitas internal (tanpa kontrol, testing effect, ceiling effect)',
      'Batas generalisasi kesimpulan',
      'Konsistensi tujuan, metode, hasil & lampiran',
      'Pertanyaan jebakan akademik & audit naskah',
    ],
    personaPrompt:
      'Menguji ketangguhan argumentasi di bawah tekanan, konsistensi logis antarbab, dan kedewasaan menghadapi kelemahan studi.',
  },
];

// 54 Pertanyaan Sidang (18 Penguji 1 + 18 Penguji 2 + 18 Penguji 3) mencakup seluruh 25 pertanyaan prioritas + pendalaman 93 hal. PDF
export const DEFENSE_QUESTIONS: DefenseQuestion[] = [
  // ==================== PENGUJI 1: THEORETICAL (18 SOAL) ====================
  {
    id: 'def-t1',
    number: 1,
    examinerId: 'theoretical',
    difficulty: 1,
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 1–4',
    question: 'Mengapa Anda memilih judul penelitian "Pengembangan Game Simulasi Materi Sistem Ekskresi Manusia untuk Meningkatkan Pemahaman Konsep Peserta Didik Kelas VIII SMP"?',
    requiredConcepts: [
      { label: 'Karakteristik abstrak/mikroskopis sistem ekskresi', keywords: ['abstrak', 'mikroskopis', 'tidak kasatmata', 'dalam tubuh'] },
      { label: 'Temuan studi pendahuluan SMPN 25 Malang / miskonsepsi', keywords: ['smpn 25', '25 malang', 'miskonsepsi', 'buku teks', 'lab komputer'] },
      { label: 'Potensi game simulasi untuk pemahaman konsep C2', keywords: ['game simulasi', 'pemahaman konsep', 'c2', 'variabel'] },
    ],
    idealAnswer:
      'Judul ini lahir dari irisan masalah empiris dan kebutuhan kurikuler. Materi sistem ekskresi kelas VIII berisi proses mikroskopis di dalam tubuh (filtrasi nefron, difusi alveolus, termoregulasi kulit, perombakan eritrosit) yang rawan miskonsepsi (31% pada Baharuddin & Maturahmah 2025; 21,14% pada Dahlina dkk. 2019). Di SMPN 25 Malang, pembelajaran masih didominasi buku teks dan gambar statis meski sekolah memiliki dua laboratorium komputer. Game simulasi dipilih karena memadukan visualisasi interaktif variabel real-time dengan unsur permainan dan alur POE untuk meningkatkan pemahaman konsep C2.',
    followUpQuestion: 'Jika masalah utamanya adalah proses mikroskopis, mengapa bukan cukup dibuatkan video animasi 3D saja?',
  },
  {
    id: 'def-t2',
    number: 2,
    examinerId: 'theoretical',
    difficulty: 1,
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 1–3',
    question: 'Apa masalah utama yang sebenarnya ingin diselesaikan oleh penelitian Anda?',
    requiredConcepts: [
      { label: 'Pemahaman konsep proses belum utuh (bukan sekadar hafal istilah)', keywords: ['proses', 'hafal', 'pemahaman konsep', 'belum utuh'] },
      { label: 'Media masih statis/satu arah (buku teks, gambar, video)', keywords: ['buku teks', 'statis', 'video', 'satu arah'] },
      { label: 'Lab komputer belum optimal dimanfaatkan', keywords: ['lab komputer', 'laboratorium komputer', 'belum optimal'] },
    ],
    idealAnswer:
      'Masalah utamanya bukan ketidakmampuan siswa menghafal nama organ atau zat sisa, melainkan pemahaman konsep pada aspek proses ekskresi yang belum utuh. Di SMPN 25 Malang, siswa kesulitan menjelaskan mekanisme pembentukan urine serta peran hati, kulit, dan paru-paru sebagai organ ekskresi karena pembelajaran masih bertumpu pada media statis/satu arah dan dua laboratorium komputer belum dioptimalkan untuk kegiatan simulasi IPA.',
    followUpQuestion: 'Bagaimana Anda memastikan masalah tersebut benar-benar terjadi di SMP Negeri 25 Malang dan bukan asumsi pribadi?',
  },
  {
    id: 'def-t3',
    number: 3,
    examinerId: 'theoretical',
    difficulty: 1,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 3; BAB II hal. 13–15',
    question: 'Mengapa Anda memilih format game simulasi untuk menyelesaikan masalah tersebut?',
    requiredConcepts: [
      { label: 'Manipulasi variabel & amati respons real-time tanpa risiko', keywords: ['manipulasi', 'variabel', 'real-time', 'sebab-akibat', 'tanpa risiko'] },
      { label: 'Unsur permainan menjaga keterlibatan (misi, skor, badge)', keywords: ['misi', 'skor', 'badge', 'keterlibatan', 'motivasi', 'permainan'] },
      { label: 'Bukti meta-analisis (D’Angelo / Clark / Sitzmann)', keywords: ['d\'angelo', 'angelo', 'clark', 'sitzmann', '0,62', '0,33'] },
    ],
    idealAnswer:
      'Game simulasi memadukan dua kekuatan: (1) model simulasi yang memungkinkan siswa mengubah variabel, mengamati respons proses mikroskopis secara real-time, dan mengulang percobaan tanpa risiko (meta-analisis D’Angelo dkk. 2014: g = 0,62); serta (2) unsur permainan berupa misi, aturan bertahap, skor, dan badge yang menjaga keterlibatan belajar (Clark dkk. 2016: g = 0,33; Sitzmann 2011: deklaratif +11%, prosedural +14%, retensi +9%).',
    followUpQuestion: 'Kalau begitu, unsur game apa saja yang Anda masukkan dan mengapa Anda meniadakan nyawa serta batas waktu?',
  },
  {
    id: 'def-t4',
    number: 4,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 12–15',
    question: 'Apa perbedaan mendasar antara game simulasi yang Anda kembangkan dengan multimedia interaktif biasa?',
    requiredConcepts: [
      { label: 'Multimedia biasa fokus penyajian konten & navigasi', keywords: ['penyajian', 'konten', 'navigasi', 'menu'] },
      { label: 'Game simulasi punya model dinamis sebab-akibat / manipulasi variabel', keywords: ['model', 'manipulasi', 'variabel', 'sebab-akibat', 'respons'] },
      { label: 'Memuat 6 unsur struktural game (aturan, misi, tantangan, umpan balik, interaksi, representasi)', keywords: ['aturan', 'misi', 'tantangan', 'badge', 'prensky', 'penguncian'] },
    ],
    idealAnswer:
      'Multimedia interaktif biasa umumnya berfokus pada penyajian teks, gambar, dan navigasi menu dua arah. Sementara METABODY sebagai game simulasi dibangun di atas model proses biologis dinamis yang merespons manipulasi variabel secara real-time (asupan air, garam/gula, suhu 15–42°C, polutan, laju napas) sekaligus memadukan enam unsur struktural game Prensky (2001): aturan penguncian tahap, tujuan 3 misi per stasiun, tantangan prediksi & kuis, umpan balik skor/badge, interaksi langsung, dan representasi laboratorium virtual.',
    followUpQuestion: 'Apakah di dalam METABODY masih ada unsur tutorial atau tes menurut klasifikasi Alessi & Trollip?',
  },
  {
    id: 'def-t5',
    number: 5,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 4; BAB II hal. 21–23',
    question: 'Apa kebaruan (novelty) dan research gap penelitian Anda dibandingkan penelitian terdahulu?',
    requiredConcepts: [
      { label: 'Memadukan seluruh 4 organ ekskresi & keterkaitannya', keywords: ['empat organ', '4 organ', 'keterkaitan', 'hati', 'ginjal'] },
      { label: 'Manipulasi variabel real-time dalam bentuk game', keywords: ['manipulasi', 'real-time', 'game'] },
      { label: 'Alur POE terkunci bertahap + perbandingan prediksi vs fakta', keywords: ['poe', 'terkunci', 'prediksi', 'fakta'] },
      { label: 'Pemetaan kuis/tes pada 7 indikator C2 & model Alessi-Trollip untuk ekskresi SMP', keywords: ['7 indikator', 'tujuh indikator', 'c2', 'alessi'] },
    ],
    idealAnswer:
      'Berdasarkan telaah 7 studi terdahulu (Tabel 2.3), penelitian sebelumnya umumnya hanya fokus satu organ (misalnya Lubbiyah dkk. 2023 fokus ginjal) atau menitikberatkan penyajian konten/AR 3D. Kebaruan METABODY terletak pada integrasi utuh lima celah: (1) mencakup keempat organ ekskresi beserta keterkaitannya (misal urea hati → ginjal); (2) manipulasi variabel real-time dalam format game; (3) alur POE terkunci bertahap beserta perbandingan prediksi vs fakta; (4) kuis dan tes dipetakan eksplisit pada 7 indikator C2; serta (5) penerapan model Alessi & Trollip pada sistem ekskresi jenjang SMP.',
    followUpQuestion: 'Di mana letak keterkaitan antarorgan tersebut secara konkret di dalam antarmuka METABODY?',
  },
  {
    id: 'def-t6',
    number: 6,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 3; BAB II hal. 15',
    question: 'Apa hubungan strategi Predict-Observe-Explain (POE) dengan desain produk METABODY Anda?',
    requiredConcepts: [
      { label: 'White & Gunstone (1992) sebagai dukungan instruksional simulasi', keywords: ['white', 'gunstone', 'instruksional', 'd\'angelo', '0,49'] },
      { label: 'Pemetaan ke 3 tab berurutan (Prediksi, Eksplorasi, Penjelasan)', keywords: ['prediksi', 'eksplorasi', 'penjelasan', 'tab'] },
      { label: 'Penguncian prediksi memunculkan konsepsi awal & konflik kognitif', keywords: ['kunci', 'konsepsi awal', 'konflik kognitif'] },
    ],
    idealAnswer:
      'Merujuk D’Angelo dkk. (2014), simulasi dengan dukungan instruksional memberi efek tambahan sedang (g = 0,49). Strategi POE dari White & Gunstone (1992) ditanamkan sebagai kerangka instruksional inti METABODY: Tab 1 Prediksi mewajibkan siswa mengunci dugaan awal pada skenario kasus untuk memunculkan konsepsi awalnya; Tab 2 Eksplorasi memandu pengamatan melalui 3 misi variabel; dan Tab 3 Penjelasan membandingkan prediksi siswa dengan fakta simulasi agar konflik kognitif terselesaikan.',
    followUpQuestion: 'Bagaimana jika prediksi siswa ternyata sudah benar sejak awal — apakah POE masih bermanfaat?',
  },
  {
    id: 'def-t7',
    number: 7,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 2; BAB II hal. 15–16',
    question: 'Mengapa Anda menggunakan teori perkembangan kognitif Jean Piaget dalam penelitian ini?',
    requiredConcepts: [
      { label: 'Siswa kelas VIII (13–14 tahun) awal tahap operasional formal / transisi', keywords: ['13', '14', 'operasional formal', 'transisi', 'konkret'] },
      { label: 'Asimilasi, akomodasi, disequilibrium, ekuilibrasi', keywords: ['asimilasi', 'akomodasi', 'disequilibrium', 'ekuilibrasi', 'ketidakseimbangan'] },
      { label: 'Penalaran hipotetis-deduktif lewat manipulasi variabel', keywords: ['hipotetis', 'deduktif', 'variabel', 'jangkar konkret'] },
    ],
    idealAnswer:
      'Pertama, menurut Inhelder & Piaget (1958), siswa kelas VIII berusia 13–14 tahun berada pada awal tahap operasional formal (mulai berpikir abstrak dan bernalar hipotetis-deduktif), namun sebagian masih transisi dari operasional konkret sehingga butuh jangkar visual konkret. Kedua, menurut Piaget (1964), ketidaksesuaian antara prediksi awal dan fakta simulasi memicu disequilibrium yang mendorong akomodasi dan ekuilibrasi melalui Tab Penjelasan untuk membentuk skema baru.',
    followUpQuestion: 'Apakah penelitian Anda mengukur secara langsung proses disequilibrium dan ekuilibrasi tersebut?',
  },
  {
    id: 'def-t8',
    number: 8,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 16; BAB IV hal. 62',
    question: 'Bagaimana Cognitive Theory of Multimedia Learning (Richard Mayer) diterapkan secara konkret pada METABODY?',
    requiredConcepts: [
      { label: '3 asumsi (Dual Channels, Limited Capacity, Active Processing)', keywords: ['dual channel', 'limited capacity', 'active processing', 'saluran', 'kapasitas'] },
      { label: 'Minimal 3 prinsip desain (Multimedia, Koherensi, Signaling, Spatial Contiguity, Segmenting, Pre-training)', keywords: ['koherensi', 'signaling', 'spatial contiguity', 'segmenting', 'pre-training', 'zero-scroll', 'hotspot'] },
      { label: 'Tujuan mengelola beban kognitif', keywords: ['beban kognitif', 'cognitive load', 'efisien'] },
    ],
    idealAnswer:
      'CTML Mayer (2021) bertumpu pada 3 asumsi: dual channels, limited capacity, dan active processing. Di METABODY, prinsip desainnya diterapkan langsung: Multimedia (ilustrasi SVG + teks singkat), Signaling (hotspot berdenyut & badge parameter), Spatial Contiguity (tooltip tepat di dekat organ), Segmenting (4 stasiun × 4 tab terkunci), Koherensi (tanpa dekorasi berlebih & layar zero-scroll), dan Pre-training (halaman Petunjuk & Info Organ). Hasilnya tercermin pada skor 100% aspek Komunikasi Visual oleh ahli media.',
    followUpQuestion: 'Mengapa desain zero-scroll (tanpa gulir) sangat ditekankan dalam kaitan dengan teori Mayer?',
  },
  {
    id: 'def-t9',
    number: 9,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 1, 9; BAB II hal. 16–18',
    question: 'Mengapa pengukuran pemahaman konsep dalam skripsi Anda dibatasi pada dimensi kognitif C2 (Memahami)?',
    requiredConcepts: [
      { label: 'Fokus masalah siswa pada membangun makna proses, bukan sekadar C1 hafalan', keywords: ['c1', 'hafalan', 'mengonstruksi makna', 'proses'] },
      { label: 'Tujuh indikator C2 sudah mencakup sebab-akibat, perbandingan, dan penarikan simpulan', keywords: ['tujuh indikator', '7 indikator', 'sebab-akibat', 'menyimpulkan', 'menjelaskan'] },
      { label: 'Relevansi dengan tahap awal operasional formal & batasan operasional penelitian', keywords: ['definisi operasional', 'batasan', 'tahap', 'kelas viii'] },
    ],
    idealAnswer:
      'Masalah inti di SMPN 25 Malang adalah siswa baru sampai tahap mengingat istilah (C1) namun belum mampu mengonstruksi makna proses ekskresi. Dalam Taksonomi Bloom Revisi Anderson & Krathwohl (2001), dimensi Memahami (C2) bukan sekadar definisi dangkal, melainkan mencakup tujuh proses kognitif yang kaya — termasuk menafsirkan grafik, membandingkan kondisi, menyimpulkan gangguan, hingga menjelaskan model sebab-akibat. Membatasi pada C2 menjaga fokus operasional instrumen sekaligus sesuai karakteristik siswa kelas VIII.',
    followUpQuestion: 'Padahal CP IPA Fase D menggunakan kata kerja "menganalisis" (C4). Bagaimana Anda menjelaskan kesesuaian C2 dengan CP tersebut?',
  },
  {
    id: 'def-t10',
    number: 10,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 17–18 (Tabel 2.1)',
    question: 'Mengapa Anda menggunakan ketujuh indikator Anderson & Krathwohl (2001) dan bagaimana penerapannya di METABODY?',
    requiredConcepts: [
      { label: 'Menyebutkan minimal 5 dari 7 indikator C2', keywords: ['menafsirkan', 'mencontohkan', 'mengklasifikasikan', 'merangkum', 'menyimpulkan', 'membandingkan', 'menjelaskan'] },
      { label: 'Menjawab research gap pengukuran yang sebelumnya terlalu umum', keywords: ['celah', 'gap', 'umum', 'terpetakan'] },
      { label: 'Diterapkan di kuis internal (min 2x) dan 20 soal pretest-posttest', keywords: ['kuis', 'pretest', 'posttest', 'tabel 2.1', 'tabel 3.4'] },
    ],
    idealAnswer:
      'Ketujuh indikator (menafsirkan, mencontohkan, mengklasifikasikan, merangkum, menyimpulkan, membandingkan, menjelaskan) membuat konstruksi pemahaman konsep terukur secara menyeluruh, menjawab celah riset terdahulu yang hanya mengukur hasil belajar umum. Semuanya dipetakan langsung pada interaksi stasiun (Tabel 2.1 & 2.2), 20 soal kuis internal (tiap indikator ≥ 2 kali), dan 20 soal pretest–posttest (Tabel 3.4).',
    followUpQuestion: 'Berikan satu contoh konkret indikator "Menafsirkan" dan "Mengklasifikasikan" di stasiun METABODY!',
  },
  {
    id: 'def-t11',
    number: 11,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 5; BAB II hal. 10',
    question: 'Apa kontribusi konkret penelitian ini bagi disiplin ilmu Teknologi Pendidikan?',
    requiredConcepts: [
      { label: 'Kawasan Pengembangan (Seels & Richey, 1994)', keywords: ['kawasan pengembangan', 'seels', 'richey', 'desain ke bentuk fisik'] },
      { label: 'Sintesis model Alessi & Trollip + POE + unsur game + C2', keywords: ['alessi', 'poe', 'game', 'anderson', 'krathwohl'] },
      { label: 'Solusi masalah belajar melalui artefak teknologi luring yang tervalidasi', keywords: ['masalah belajar', 'luring', 'offline', 'laboratorium'] },
    ],
    idealAnswer:
      'Merujuk Seels & Richey (1994), penelitian ini berkontribusi langsung pada kawasan Pengembangan Teknologi Pendidikan dengan menerjemahkan spesifikasi desain pedagogis ke produk fisik HTML5 luring. Secara teoretis (BAB I hal. 5), penelitian ini memperkaya model integrasi Alessi & Trollip (2001), strategi POE, unsur game non-kompetitif, prinsip CTML Mayer, dan pengukuran 7 indikator C2 untuk memecahkan masalah belajar IPA yang abstrak.',
    followUpQuestion: 'Selain kawasan pengembangan, kawasan Teknologi Pendidikan mana lagi yang bersinggungan dengan penelitian Anda?',
  },
  {
    id: 'def-t12',
    number: 12,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 14–15',
    question: 'Mengapa METABODY sengaja tidak menyertakan nyawa (lives), batas waktu (timer), dan kompetisi antarpemain?',
    requiredConcepts: [
      { label: 'Tantangan bersifat personal / fokus pada pemahaman konsep', keywords: ['personal', 'fokus', 'pemahaman konsep'] },
      { label: 'Menghindari siswa terburu-buru atau cemas/teralihkan dari refleksi', keywords: ['buru-buru', 'beban', 'refleksi', 'tekanan', 'mengganggu'] },
      { label: 'Enam unsur game Prensky tetap terpenuhi tanpa 3 unsur tersebut', keywords: ['prensky', 'misi', 'aturan', 'badge', 'skor'] },
    ],
    idealAnswer:
      'Pada BAB II hal. 15 ditegaskan bahwa peniadaan nyawa, batas waktu, dan kompetisi antarpemain adalah keputusan desain sadar agar tantangan bersifat personal dan perhatian siswa tidak tersedot pada kecepatan klik atau kecemasan kalah, melainkan tetap tertuju pada pemahaman konsep. Meskipun demikian, keenam unsur struktural game Prensky (2001) tetap terpenuhi melalui penguncian tahap, 3 misi pengamatan, skenario tantangan, skor, persentase penguasaan, dan badge.',
    followUpQuestion: 'Jika tidak ada batas waktu, bagaimana menjaga siswa selesai tepat waktu dalam durasi 3×40 menit di lab komputer?',
  },
  {
    id: 'def-t13',
    number: 13,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 14',
    question: 'Bagaimana siklus pembelajaran game Garris, dkk. (2002) terwujud di dalam METABODY?',
    requiredConcepts: [
      { label: 'Siklus penilaian pengguna → perilaku pengguna → umpan balik sistem', keywords: ['penilaian', 'perilaku', 'umpan balik', 'siklus'] },
      { label: 'Tahap refleksi (debriefing) menghubungkan bermain dengan tujuan belajar', keywords: ['debriefing', 'refleksi', 'tab penjelasan', 'konsep inti'] },
    ],
    idealAnswer:
      'Garris dkk. (2002) memodelkan game-based learning sebagai siklus berulang antara penilaian pengguna, perilaku pengguna, dan umpan balik sistem, yang wajib ditutup refleksi (debriefing). Di METABODY, siswa melakukan penilaian/dugaan (Tab Prediksi), berperilaku memanipulasi variabel (Tab Eksplorasi), menerima umpan balik visual real-time & centang misi, lalu menjalani debriefing pada Tab Penjelasan yang menautkan hasil simulasi ke konsep inti.',
    followUpQuestion: 'Mengapa debriefing krusial pada game edukasi sains?',
  },
  {
    id: 'def-t14',
    number: 14,
    examinerId: 'theoretical',
    difficulty: 1,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 11–12',
    question: 'Fungsi media pembelajaran menurut Arsyad (2019) manakah yang paling krusial bagi materi sistem ekskresi?',
    requiredConcepts: [
      { label: 'Mengatasi keterbatasan daya indra, ruang, dan waktu', keywords: ['daya indra', 'ruang', 'waktu', 'mata telanjang', 'mikroskopis'] },
      { label: 'Memperjelas pesan agar tidak verbalistis', keywords: ['verbalistis', 'memperjelas'] },
      { label: 'Contoh proses (filtrasi nefron / difusi alveolus)', keywords: ['nefron', 'glomerulus', 'alveolus', 'difusi'] },
    ],
    idealAnswer:
      'Dari empat fungsi media menurut Arsyad (2019), fungsi mengatasi keterbatasan daya indra, ruang, dan waktu serta mengurangi verbalisme adalah yang paling krusial. Proses penyaringan darah di glomerulus, difusi gas di alveolus, hingga perombakan eritrosit di hati tidak dapat diamati dengan mata telanjang di kelas, sehingga media simulasi mempercepat dan memperbesar skala proses tersebut agar kasatmata.',
    followUpQuestion: 'Bagaimana keterbatasan ruang dan waktu tersebut diatasi di stasiun Hepar Lab?',
  },
  {
    id: 'def-t15',
    number: 15,
    examinerId: 'theoretical',
    difficulty: 3,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 20–21',
    question: 'Bagaimana temuan miskonsepsi Dahlina dkk. (2019) memengaruhi perancangan konten stasiun METABODY?',
    requiredConcepts: [
      { label: 'Miskonsepsi terbanyak pada pengeluaran keringat → Dermis Shield', keywords: ['keringat', 'dermis shield', 'kulit', 'menguap'] },
      { label: 'Kesalahan terbanyak pada zat warna empedu/bilirubin → Hepar Lab', keywords: ['empedu', 'bilirubin', 'hepar lab', 'hati', 'usus'] },
      { label: 'Visualisasi proses membuat konsep abstrak menjadi konkret', keywords: ['visualisasi', 'konkret', 'miskonsepsi'] },
    ],
    idealAnswer:
      'Dahlina dkk. (2019) mencatat 21,14% siswa kelas VIII mengalami miskonsepsi, terbanyak pada pengeluaran keringat dan kesalahan terbanyak pada zat warna empedu. Temuan ini langsung dijawab melalui Dermis Shield (siswa melihat langsung keringat keluar lewat pori lalu menguap saat suhu >32°C) dan Hepar Lab (siswa mengikuti animasi bertahap eritrosit → heme → biliverdin → bilirubin menuju saluran empedu dan usus).',
    followUpQuestion: 'Lalu bagaimana dengan temuan miskonsepsi Baharuddin & Maturahmah (2025)?',
  },
  {
    id: 'def-t16',
    number: 16,
    examinerId: 'theoretical',
    difficulty: 2,
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 18–20',
    question: 'Jelaskan secara singkat 5 tujuan pembelajaran yang ditampilkan eksplisit di dalam METABODY!',
    requiredConcepts: [
      { label: 'Ginjal (filtrasi, reabsorpsi, augmentasi)', keywords: ['urine', 'filtrasi', 'reabsorpsi', 'augmentasi', 'nefron'] },
      { label: 'Kulit (suhu & keringat) dan Paru-paru (inspirasi-ekspirasi & difusi)', keywords: ['kulit', 'suhu', 'keringat', 'paru', 'difusi', 'inspirasi'] },
      { label: 'Hati (eritrosit & urea) dan Gangguan organ + upaya menjaga kesehatan', keywords: ['hati', 'eritrosit', 'urea', 'gangguan', 'kesehatan'] },
    ],
    idealAnswer:
      'Sesuai BAB II hal. 18, lima tujuan pembelajaran METABODY adalah peserta didik mampu: (1) menjelaskan pembentukan urine (filtrasi, reabsorpsi, augmentasi) lewat simulasi nefron; (2) menyimpulkan peran kulit dalam termoregulasi dan keringat; (3) membandingkan udara inspirasi–ekspirasi dan difusi di alveolus; (4) merangkum peran hati dalam perombakan eritrosit tua dan pembentukan urea; serta (5) mencontohkan gangguan organ ekskresi dan upaya menjaga kesehatannya.',
    followUpQuestion: 'Di mana fitur gangguan organ ekskresi disajikan dalam METABODY?',
  },
  {
    id: 'def-t17',
    number: 17,
    examinerId: 'theoretical',
    difficulty: 3,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 14; BAB IV hal. 64',
    question: 'Apa temuan meta-analisis Wouters dkk. (2013) yang Anda kutip, dan bagaimana relevansinya dengan hasil uji beta Anda?',
    requiredConcepts: [
      { label: 'Serious game lebih efektif: pembelajaran d = 0,29 & retensi d = 0,36', keywords: ['0,29', '0,36', 'serious game', 'retensi'] },
      { label: 'Lebih efektif jika multi-sesi & dipadukan metode pembelajaran lain', keywords: ['beberapa sesi', 'multi', 'metode lain', 'diskusi'] },
      { label: 'Menjelaskan mengapa 1 pertemuan belum optimal untuk semua siswa', keywords: ['satu pertemuan', '25%', 'n-gain rendah', 'pendampingan'] },
    ],
    idealAnswer:
      'Wouters dkk. (2013) menemukan bahwa serious game lebih efektif dibanding pembelajaran konvensional dalam pembelajaran (d = 0,29) dan retensi (d = 0,36), tetapi efektivitasnya jauh lebih kuat bila dimainkan dalam beberapa sesi dan dipadukan dengan metode pembelajaran lain. Temuan ini sangat relevan di BAB IV hal. 64 untuk menjelaskan mengapa uji beta 1 pertemuan masih menyisakan 6 siswa (25%) pada N-Gain rendah, sekaligus menjadi dasar saran multi-pertemuan + diskusi kelas.',
    followUpQuestion: 'Bagaimana bentuk pemaduan METABODY dengan metode lain yang Anda rekomendasikan bagi guru?',
  },
  {
    id: 'def-t18',
    number: 18,
    examinerId: 'theoretical',
    difficulty: 3,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 21–22 (Tabel 2.3); BAB IV hal. 63',
    question: 'Penelitian Tika dkk. (2024) menghasilkan N-Gain 0,7113 (tinggi) dan Lubbiyah dkk. (2023) 0,62 (sedang). Mengapa N-Gain METABODY hanya 0,52?',
    requiredConcepts: [
      { label: 'Perbandingan bersifat indikatif karena instrumen, subjek & skor awal berbeda', keywords: ['indikatif', 'instrumen', 'subjek', 'skor awal', 'hati-hati'] },
      { label: 'Pretest awal sudah sangat tinggi (81,11) / ceiling effect', keywords: ['81,11', 'pretest', 'tinggi', 'plafon', 'ceiling'] },
      { label: 'Cakupan METABODY lebih luas (4 organ sekaligus dalam 1 pertemuan)', keywords: ['4 organ', 'empat organ', 'luas', '1 pertemuan', 'satu pertemuan'] },
    ],
    idealAnswer:
      'Seperti dianalisis pada BAB IV hal. 63, perbandingan antarpenelitian harus hati-hati karena instrumen, karakteristik subjek, dan skor pretest berbeda (bahkan Lubbiyah dkk. mengukur hasil belajar kognitif dan fokus pada ginjal saja). Pada penelitian ini, rata-rata pretest sudah sangat tinggi (81,11) sehingga ruang peningkatan sempit, seluruh 4 organ dipadatkan dalam satu pertemuan 3×40 menit, dan 25% siswa ber-pretest 70–75 memerlukan pendampingan lebih lanjut. Meski N-Gain 0,52 (sedang), ukuran efek r mencapai 0,61 (besar).',
    followUpQuestion: 'Apakah kategori N-Gain sedang berarti METABODY gagal memenuhi tujuan penelitian?',
  },

  // ==================== PENGUJI 2: METHODOLOGY (18 SOAL) ====================
  {
    id: 'def-m1',
    number: 19,
    examinerId: 'methodology',
    difficulty: 1,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB II hal. 10–11; BAB III hal. 24',
    question: 'Mengapa Anda memilih model pengembangan Alessi & Trollip (2001)?',
    requiredConcepts: [
      { label: 'Dirancang khusus untuk multimedia pembelajaran (simulasi & game)', keywords: ['khusus', 'multimedia', 'simulasi', 'game', 'permainan'] },
      { label: '3 tahap (Planning, Design, Development) + 3 atribut iteratif', keywords: ['planning', 'design', 'development', 'standards', 'ongoing evaluation', 'project management', 'iteratif'] },
      { label: 'Memuat flowchart, storyboard, prototipe, uji alpha & uji beta', keywords: ['flowchart', 'storyboard', 'prototipe', 'alpha', 'beta'] },
    ],
    idealAnswer:
      'Model Alessi & Trollip (2001) sejak awal dirancang khusus untuk pengembangan multimedia pembelajaran interaktif, termasuk tutorial, game, dan simulasi. Model ini memandu secara rinci dari Planning (style manual, batasan), Design (analisis konsep, flowchart, storyboard, prototipe), hingga Development (produksi kode, uji alpha, revisi, uji beta), dengan tiga atribut penyeluruh (Standards, Ongoing Evaluation, Project Management) yang iteratif untuk menguji logika simulasi berulang kali.',
    followUpQuestion: 'Berikan satu contoh nyata bagaimana atribut Ongoing Evaluation bekerja selama Anda membangun METABODY!',
  },
  {
    id: 'def-m2',
    number: 20,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB II hal. 10–11; BAB III hal. 24',
    question: 'Mengapa Anda tidak menggunakan model ADDIE atau 4-D yang jauh lebih populer di skripsi pendidikan?',
    requiredConcepts: [
      { label: 'ADDIE/4-D adalah model instruksional umum', keywords: ['umum', 'generik', 'instruksional'] },
      { label: 'Alessi & Trollip punya tahapan teknis spesifik perangkat lunak (prototipe, alpha, beta)', keywords: ['prototipe', 'alpha', 'beta', 'storyboard', 'perangkat lunak', 'multimedia'] },
      { label: 'Preseden empiris IPA SMP (Hotimah & Muhtadi, 2017)', keywords: ['hotimah', 'muhtadi', '2017'] },
    ],
    idealAnswer:
      'ADDIE dan 4-D adalah model desain instruksional umum yang dapat dipakai untuk bahan ajar cetak hingga kurikulum, sehingga tidak merinci kebutuhan teknis pengembangan perangkat lunak interaktif. METABODY adalah game simulasi HTML5 yang memerlukan panduan gaya visual, prototipe interaksi partikel, uji alpha (validasi ahli), dan uji beta (penggunaan nyata di lab komputer). Alessi & Trollip secara eksplisit memuat langkah-langkah tersebut dan telah terbukti efektif pada multimedia IPA SMP (Hotimah & Muhtadi, 2017).',
    followUpQuestion: 'Apakah di tahap Development Anda melaksanakan seluruh langkah Alessi & Trollip termasuk revisi akhir?',
  },
  {
    id: 'def-m3',
    number: 21,
    examinerId: 'methodology',
    difficulty: 1,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 28–29',
    question: 'Mengapa dalam tahap Development Anda menggunakan uji alpha dan uji beta secara bertahap?',
    requiredConcepts: [
      { label: 'Uji alpha oleh ahli materi & media untuk kelayakan sebelum ke siswa', keywords: ['alpha', 'ahli materi', 'ahli media', 'kelayakan', 'sebelum'] },
      { label: 'Revisi dilakukan sebelum uji beta agar produk bebas cacat konsep/teknis', keywords: ['revisi', 'saraf', 'cacat', 'miskonsepsi'] },
      { label: 'Uji beta pada 27 siswa VIII-C untuk mengukur efektivitas nyata', keywords: ['beta', '27', 'efektivitas', 'pretest', 'posttest'] },
    ],
    idealAnswer:
      'Sesuai prosedur Alessi & Trollip (2001), uji alpha dilakukan lebih dulu oleh ahli materi dan ahli media untuk memastikan kebenaran konsep, ketepatan pedagogis, dan kestabilan teknis sebelum menyentuh peserta didik — terbukti ahli materi menemukan kekurangan 5 reseptor saraf kulit yang segera direvisi. Setelah dinyatakan sangat layak, barulah dilakukan uji beta pada 27 siswa kelas VIII-C dalam kondisi mendekati nyata di lab komputer untuk mengukur efektivitas terhadap pemahaman konsep.',
    followUpQuestion: 'Apa perbedaan peran ahli materi dan ahli media dalam uji alpha Anda?',
  },
  {
    id: 'def-m4',
    number: 22,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB III hal. 38–39; BAB IV hal. 52–62',
    question: 'Apa perbedaan antara validitas/kelayakan produk dan efektivitas produk dalam penelitian Anda?',
    requiredConcepts: [
      { label: 'Validitas/kelayakan = penilaian pakar atas kualitas isi, desain & teknis (uji alpha)', keywords: ['kelayakan', 'pakar', 'ahli', 'alpha', '95,56', '98,52'] },
      { label: 'Efektivitas = dampak empiris pada peningkatan pemahaman konsep siswa (uji beta)', keywords: ['efektivitas', 'empiris', 'siswa', 'beta', 'pemahaman konsep'] },
      { label: 'Layak tidak otomatis efektif; diukur dengan instrumen & analisis berbeda', keywords: ['tidak otomatis', 'angket', 'tes', 'wilcoxon', 'n-gain'] },
    ],
    idealAnswer:
      'Validitas atau kelayakan produk diukur pada uji alpha menggunakan angket Likert 1–5 oleh ahli materi (95,56%) dan ahli media (98,52%) dengan kriteria Arikunto (>60%). Ini hanya menilai kualitas substansi dan rekayasa media menurut ahli, tidak otomatis membuktikan media bekerja di kelas. Efektivitas diukur pada uji beta menggunakan 20 soal tes pretest–posttest pada 27 siswa dengan dua syarat: signifikansi Wilcoxon (p < 0,05) dan rata-rata N-Gain minimal sedang (g ≥ 0,3).',
    followUpQuestion: 'Sebutkan instrumen dan sumber adaptasi untuk validasi ahli materi dan ahli media!',
  },
  {
    id: 'def-m5',
    number: 23,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 34',
    question: 'Mengapa Anda menggunakan desain One-Group Pretest-Posttest (O₁ X O₂) pada uji beta?',
    requiredConcepts: [
      { label: 'Uji beta terbatas pada satu kelas (VIII-C, 27 siswa) sesuai konteks R&D', keywords: ['terbatas', 'satu kelas', 'viii-c', '27', 'uji beta'] },
      { label: 'Membandingkan pemahaman sebelum (O₁) dan sesudah (O₂) perlakuan METABODY', keywords: ['sebelum', 'sesudah', 'o1', 'o2', 'sugiyono'] },
      { label: 'Mengakui keterbatasan praeksperimen tanpa kelompok kontrol', keywords: ['praeksperimen', 'keterbatasan', 'kelompok kontrol'] },
    ],
    idealAnswer:
      'Desain praeksperimen One-Group Pretest-Posttest (Sugiyono, 2019) digunakan karena uji beta Alessi & Trollip dalam penelitian ini difokuskan sebagai uji coba terbatas pada satu kelas (VIII-C, 27 siswa) di laboratorium komputer SMPN 25 Malang untuk melihat perubahan skor pemahaman konsep sebelum (O₁) dan sesudah (O₂) penggunaan METABODY. Keterbatasan ketiadaan kelompok kontrol telah diakui secara terbuka pada subbab 4.4.3.',
    followUpQuestion: 'Mengapa Anda tidak langsung menambah satu kelas lagi sebagai kelompok kontrol?',
  },
  {
    id: 'def-m6',
    number: 24,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 29, 34; BAB IV hal. 64–65',
    question: 'Mengapa penelitian ini tidak menggunakan kelompok kontrol?',
    requiredConcepts: [
      { label: 'Fokus penelitian adalah R&D dengan uji beta terbatas 1 kelas (1 pertemuan)', keywords: ['r&d', 'uji beta', 'terbatas', 'satu kelas', 'satu pertemuan'] },
      { label: 'Keterbatasan alokasi waktu/ruang lingkup penelitian skripsi', keywords: ['waktu', 'ruang lingkup', 'keterbatasan'] },
      { label: 'Diakui jujur di 4.4.3 dan menjadi saran utama peneliti selanjutnya di BAB V', keywords: ['4.4.3', 'saran', 'peneliti selanjutnya', 'kelompok kontrol'] },
    ],
    idealAnswer:
      'Ruang lingkup uji beta dalam penelitian R&D ini dibatasi pada uji coba terbatas satu kelas (VIII-C) dalam satu pertemuan 3×40 menit di laboratorium komputer sesuai izin dan alokasi waktu sekolah. Saya tidak mengklaim desain ini sekuat eksperimen sejati; justru saya mencatat ketiadaan kelompok kontrol sebagai keterbatasan pertama di BAB IV subbab 4.4.3 dan menjadikannya rekomendasi utama bagi peneliti selanjutnya di BAB V hal. 67.',
    followUpQuestion: 'Jika tanpa kelompok kontrol, bagaimana Anda menyikapi perbandingan arah temuan dengan meta-analisis D’Angelo dkk.?',
  },
  {
    id: 'def-m7',
    number: 25,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38; BAB IV hal. 59–60',
    question: 'Mengapa analisis hipotesis Anda menggunakan uji Wilcoxon Signed Rank Test, bukan Paired Sample t-Test?',
    requiredConcepts: [
      { label: 'Uji normalitas Shapiro-Wilk (n = 24 < 50)', keywords: ['shapiro-wilk', 'shapiro', 'normalitas', '24'] },
      { label: 'Signifikansi pretest (0,031) dan posttest (0,019) < 0,05 → tidak normal', keywords: ['0,031', '0,019', '0,05', 'tidak normal'] },
      { label: 'Syarat parametrik t-test tidak terpenuhi → nonparametrik berpasangan Wilcoxon', keywords: ['t-test', 'nonparametrik', 'berpasangan', 'wilcoxon'] },
    ],
    idealAnswer:
      'Paired sample t-test adalah uji parametrik yang mensyaratkan data berdistribusi normal (p > 0,05). Hasil uji normalitas Shapiro-Wilk terhadap n = 24 menunjukkan signifikansi pretest p = 0,031 dan posttest p = 0,019 (keduanya < 0,05; demikian pula Kolmogorov-Smirnov 0,038 dan 0,003). Karena asumsi normalitas tidak terpenuhi, digunakan alternatif nonparametrik untuk dua sampel berpasangan yaitu Wilcoxon Signed Rank Test (Wilcoxon, 1945).',
    followUpQuestion: 'Apa arti angka Negative Ranks = 0, Positive Ranks = 23, dan Ties = 1 pada Tabel 4.10?',
  },
  {
    id: 'def-m8',
    number: 26,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 60',
    question: 'Apa makna nilai Z = −4,247 dan p < 0,001 pada hasil uji Wilcoxon Anda?',
    requiredConcepts: [
      { label: 'p < 0,001 jauh lebih kecil dari α = 0,05 sehingga H₀ ditolak', keywords: ['0,05', 'h0 ditolak', 'tolak h0', 'signifikan'] },
      { label: 'Terdapat perbedaan signifikan antara pretest dan posttest', keywords: ['perbedaan signifikan', 'pretest', 'posttest'] },
      { label: 'Tidak otomatis berarti peningkatannya kategori tinggi (harus dilihat N-Gain & r)', keywords: ['n-gain', 'effect size', 'bukan berarti tinggi', 'besaran'] },
    ],
    idealAnswer:
      'Nilai p < 0,001 (SPSS menampilkan Asymp. Sig. 2-tailed = 0,000) jauh lebih kecil dari taraf signifikansi α = 0,05, sehingga H₀ ditolak dan H₁ diterima: terdapat perbedaan yang signifikan secara statistik antara skor pretest dan posttest (23 dari 24 siswa naik, 0 turun, 1 tetap). Namun perlu dicatat bahwa p < 0,001 hanya menyatakan konsistensi/signifikansi perbedaan, bukan besarnya peningkatan — sehingga tetap dilengkapi effect size r (0,61) dan N-Gain (0,52).',
    followUpQuestion: 'Mengapa tanda Z bernilai negatif (−4,247) padahal skor siswa justru meningkat?',
  },
  {
    id: 'def-m9',
    number: 27,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 60–61, 64',
    question: 'Mengapa rata-rata N-Gain penelitian Anda (0,52) termasuk kategori sedang, bukan tinggi?',
    requiredConcepts: [
      { label: 'Rentang kategori Hake (1998): 0,3 ≤ g < 0,7 = Sedang', keywords: ['0,3', '0,7', 'hake', 'sedang'] },
      { label: 'Pretest sudah tinggi (81,11) sehingga ruang kenaikan sempit', keywords: ['81,11', 'pretest', 'tinggi', 'plafon'] },
      { label: 'Sebaran 24 siswa: 8 tinggi (33,33%), 10 sedang (41,67%), 6 rendah (25%) pada 1 pertemuan', keywords: ['8', '10', '6', '25%', 'satu pertemuan'] },
    ],
    idealAnswer:
      'Menurut kategori Hake (1998) pada Tabel 3.7, nilai 0,52 berada pada rentang 0,3 ≤ g < 0,7 (Sedang). Secara empiris ini terjadi karena: (1) rata-rata pretest awal sudah tinggi (81,11); (2) dari 24 siswa, 8 siswa (33,33%) memang mencapai kategori tinggi dan 10 siswa (41,67%) sedang, tetapi 6 siswa (25%) ber-pretest 70–75 berada pada kategori rendah; serta (3) perlakuan hanya berlangsung 1 pertemuan 3×40 menit tanpa pendampingan multi-sesi.',
    followUpQuestion: 'Lalu mengapa Anda juga menuliskan angka N-Gain 0,47 di BAB IV hal. 61?',
  },
  {
    id: 'def-m10',
    number: 28,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 39; BAB IV hal. 60',
    question: 'Apa arti nilai effect size r = 0,61 dan bagaimana cara menghitungnya dalam skripsi Anda?',
    requiredConcepts: [
      { label: 'Rumus Fritz dkk. (2012): r = |Z| / √N', keywords: ['fritz', '|z|', 'akar', '√48', '48'] },
      { label: 'N = 48 adalah total observasi pretest + posttest dari 24 siswa', keywords: ['48', 'observasi', '24', 'pretest', 'posttest'] },
      { label: 'r ≥ 0,50 termasuk kategori efek besar', keywords: ['besar', '0,5', 'pengaruh'] },
    ],
    idealAnswer:
      'Mengacu Fritz, dkk. (2012) pada BAB III hal. 39, ukuran efek uji Wilcoxon dihitung dengan r = |Z|/√N, dengan N adalah jumlah seluruh observasi pretest dan posttest (24 + 24 = 48). Maka r = 4,247 / √48 = 0,61. Karena r ≥ 0,50, ukuran efek termasuk kategori besar, yang mencerminkan konsistensi kuat arah peningkatan skor (23 siswa naik, 0 turun, 1 tetap) pada 24 siswa yang memiliki ruang peningkatan.',
    followUpQuestion: 'Bagaimana mungkin effect size r masuk kategori Besar (0,61), sementara N-Gain masuk kategori Sedang (0,52)?',
  },
  {
    id: 'def-m11',
    number: 29,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38–39; BAB IV hal. 58–61',
    question: 'Mengapa jumlah data pada uji normalitas, Wilcoxon, dan N-Gain adalah 24, padahal subjek uji beta berjumlah 27 peserta didik?',
    requiredConcepts: [
      { label: '3 peserta didik (APA, KA1, MSM) sudah mendapat nilai pretest 100', keywords: ['3', 'tiga', '100', 'apa', 'ka1', 'msm'] },
      { label: 'Tidak ada ruang peningkatan / efek plafon & penyebut N-Gain = 0', keywords: ['penyebut', 'nol', '0', 'ruang peningkatan', 'plafon'] },
      { label: 'N = 27 tetap dilaporkan di statistik deskriptif (Tabel 4.8)', keywords: ['27', 'deskriptif', '81,11', '90,00'] },
    ],
    idealAnswer:
      'Seluruh 27 siswa kelas VIII-C tetap dilaporkan pada Tabel 4.7 dan statistik deskriptif Tabel 4.8 (Mean pretest 81,11 → posttest 90,00; ketuntasan KKM 85,19% → 96,30%). Namun, 3 siswa (APA, KA1, MSM) sudah meraih nilai maksimum 100 sejak pretest sehingga tidak memiliki ruang peningkatan dan menyebabkan penyebut rumus N-Gain (100 − 100) bernilai nol. Demi konsistensi sampel analisis, ketiganya dikeluarkan dari uji Shapiro-Wilk, Wilcoxon, dan N-Gain sehingga n = 24.',
    followUpQuestion: 'Bagaimana dengan 1 siswa yang nilainya tetap 70→70 (MAG)? Mengapa ia tetap dimasukkan ke n = 24?',
  },
  {
    id: 'def-m12',
    number: 30,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 30–33 (Tabel 3.1 & 3.2)',
    question: 'Bagaimana Anda menyusun instrumen validasi Ahli Materi dan Ahli Media? Dari mana rujukannya?',
    requiredConcepts: [
      { label: 'Ahli Materi: 18 butir adaptasi Alessi & Trollip (2001) + CP IPA Fase D', keywords: ['18', 'alessi', 'isi', 'penyajian', 'bahasa'] },
      { label: 'Ahli Media: 27 butir adaptasi Wahono (2006) & Leacock & Nesbit (2007)', keywords: ['27', 'wahono', 'leacock', 'nesbit', 'rekayasa', 'komunikasi visual'] },
      { label: 'Skala Likert 1–5 + kolom komentar & saran', keywords: ['likert', '1–5', '1-5', 'komentar', 'saran'] },
    ],
    idealAnswer:
      'Instrumen Ahli Materi (Tabel 3.1) terdiri atas 18 butir adaptasi kriteria evaluasi multimedia Alessi & Trollip (2001) yang dikelompokkan ke dalam Kelayakan Isi (7), Penyajian (7), dan Bahasa (4), disesuaikan CP IPA Fase D. Instrumen Ahli Media (Tabel 3.2) terdiri atas 27 butir adaptasi Wahono (2006) dan dimensi kualitas multimedia Leacock & Nesbit (2007) mencakup Rekayasa Perangkat Lunak (9), Desain Pembelajaran (11), dan Komunikasi Visual (7). Keduanya berskala Likert 1–5 disertai kolom saran.',
    followUpQuestion: 'Mengapa skor Ahli Media 98,52% memiliki aspek RPL 95,56%? Butir mana yang mendapat skor 4?',
  },
  {
    id: 'def-m13',
    number: 31,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 29–30',
    question: 'Mengapa Anda memilih SMP Negeri 25 Malang sebagai lokasi penelitian?',
    requiredConcepts: [
      { label: 'Memiliki 2 laboratorium komputer terhubung internet', keywords: ['2', 'dua', 'laboratorium komputer', 'lab komputer'] },
      { label: 'Studi pendahuluan menunjukkan masalah nyata pembelajaran sistem ekskresi', keywords: ['studi pendahuluan', 'masalah', 'wawancara', 'observasi'] },
      { label: 'Dukungan pihak sekolah dan guru IPA', keywords: ['dukungan', 'sekolah', 'izin', 'guru'] },
    ],
    idealAnswer:
      'Sesuai BAB III hal. 29, pemilihan SMP Negeri 25 Malang (NPSN 20561785) didasarkan tiga pertimbangan: (1) tersedianya dua laboratorium komputer yang mendukung implementasi game simulasi HTML5; (2) hasil studi pendahuluan (observasi & wawancara guru IPA) membuktikan adanya permasalahan nyata pada pemahaman proses sistem ekskresi; serta (3) dukungan penuh pihak sekolah dan guru IPA.',
    followUpQuestion: 'Jika media berjalan luring tanpa internet, mengapa keberadaan 2 laboratorium komputer tetap menjadi pertimbangan penting?',
  },
  {
    id: 'def-m14',
    number: 32,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 34–37',
    question: 'Bagaimana Anda menjamin bahwa soal pretest–posttest berbeda dari kuis di dalam METABODY, dan bagaimana distribusi 20 soalnya?',
    requiredConcepts: [
      { label: 'Butir tes berbeda dari 20 soal kuis internal untuk mencegah hafalan jawaban kuis', keywords: ['berbeda', 'hafalan', 'kuis'] },
      { label: '20 soal PG 4 opsi memetakan 7 indikator C2 (6×3 + Menjelaskan 2 soal)', keywords: ['20', '7 indikator', 'menjelaskan', '2', '3'] },
      { label: 'Ditelaah kesesuaian isinya oleh ahli materi sebelum digunakan', keywords: ['telaah', 'ahli materi', 'validitas isi'] },
    ],
    idealAnswer:
      'Soal tes (Tabel 3.5) disusun terpisah dari 20 soal kuis di dalam METABODY agar peningkatan skor tidak berasal dari hafalan jawaban kuis. Seluruh 20 butir pilihan ganda 4 opsi dipetakan pada 7 indikator C2 (Tabel 3.4): Menafsirkan, Mencontohkan, Mengklasifikasikan, Merangkum, Menyimpulkan, dan Membandingkan masing-masing 3 soal, serta Menjelaskan 2 soal. Sebelum dipakai, seluruh butir ditelaah kesesuaian isinya oleh ahli materi.',
    followUpQuestion: 'Mengapa indikator "Menjelaskan" hanya mendapat 2 butir soal dibandingkan 3 butir pada indikator lainnya?',
  },
  {
    id: 'def-m15',
    number: 33,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 53–56',
    question: 'Jelaskan revisi konkret yang dilakukan berdasarkan masukan Ahli Materi pada uji alpha!',
    requiredConcepts: [
      { label: 'Menambahkan 5 macam saraf pada penampang kulit Dermis Shield', keywords: ['5', 'lima', 'saraf', 'kulit', 'dermis shield'] },
      { label: 'Menyebutkan 5 reseptor: sentuhan, tekanan, getaran, suhu, nyeri', keywords: ['sentuhan', 'tekanan', 'getaran', 'suhu', 'nyeri'] },
      { label: 'Fokus materi tetap pada fungsi kulit sebagai organ ekskresi', keywords: ['ekskresi', 'melengkapi', 'struktur'] },
    ],
    idealAnswer:
      'Berdasarkan saran Ibu Endang Setyawati, S.Pd., M.M. (Tabel 4.2 & 4.6), penampang kulit pada stasiun Dermis Shield yang awalnya belum memuat reseptor saraf direvisi dengan menambahkan 5 reseptor saraf ber-hotspot, yaitu saraf sentuhan (S1), tekanan (S2), getaran (S3), suhu (S4), dan nyeri (S5) sebagaimana terlihat pada perbandingan Gambar 4.31 dan 4.32, sementara fokus utama tetap pada fungsi kulit sebagai organ ekskresi dan termoregulasi.',
    followUpQuestion: 'Di Lampiran 4 hal. 77 ada tulisan tangan saran kedua tentang difusi O₂ di alveolus. Mengapa tidak muncul di Tabel 4.6?',
  },
  {
    id: 'def-m16',
    number: 34,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB I hal. 6–8; BAB III hal. 26–28',
    question: 'Mengapa Anda membangun METABODY sebagai satu berkas HTML5 murni tanpa framework atau pustaka eksternal?',
    requiredConcepts: [
      { label: 'Berjalan luring (offline) tanpa koneksi internet dan tanpa instalasi di lab komputer', keywords: ['luring', 'offline', 'tanpa instalasi', 'internet', 'lab'] },
      { label: 'Kompatibel lintas browser & perangkat (Windows/macOS/Linux)', keywords: ['kompatibel', 'browser', 'peramban', 'ringan'] },
      { label: 'SVG beranimasi + Web Audio API ringan & mudah dibagikan guru (MGMP)', keywords: ['svg', 'web audio', 'mudah', 'satu berkas'] },
    ],
    idealAnswer:
      'Keputusan arsitektur satu berkas HTML5 murni (CSS3, Vanilla JS, SVG beranimasi, Web Audio API) berasal dari analisis batasan di tahap Planning (BAB III hal. 26): media harus dapat langsung dibuka secara luring di seluruh komputer laboratorium SMPN 25 Malang tanpa instalasi software tambahan, tanpa ketergantungan koneksi internet, kompatibel lintas peramban, dan mudah disalin/dibagikan antar guru IPA melalui MGMP.',
    followUpQuestion: 'Apakah penyatuan seluruh kode dalam satu berkas HTML5 memiliki kelemahan dari sisi pemeliharaan (maintainability)?',
  },
  {
    id: 'def-m17',
    number: 35,
    examinerId: 'methodology',
    difficulty: 3,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 58, 61, 64',
    question: 'Mengapa pada BAB IV hal. 61 Anda menghitung N-Gain secara individual (0,52) dan juga menyajikan N-Gain kelas asli Hake (0,47)?',
    requiredConcepts: [
      { label: 'N-Gain individual (0,52) untuk melihat sebaran kategori tiap peserta didik (tinggi/sedang/rendah)', keywords: ['sebaran', 'kategori', 'individual', 'tiap peserta didik', '8', '10', '6'] },
      { label: 'N-Gain Hake asli (0,47) sebagai pembanding akademik yang transparan', keywords: ['pembanding', 'hake', 'rata-rata kelas', '0,47', 'transparan'] },
      { label: 'Keduanya konsisten berada di kategori Sedang (0,3 ≤ g < 0,7)', keywords: ['sedang', 'konsisten'] },
    ],
    idealAnswer:
      'Hake (1998) aslinya merumuskan N-Gain dari rata-rata kelas: (90,00−81,11)/(100−81,11) = 0,47. Dalam penelitian ini, N-Gain dihitung per peserta didik terlebih dahulu lalu dirata-ratakan (0,52) agar sebaran kategori tiap siswa terlihat jelas — sehingga terungkap bahwa 8 siswa (33,33%) tinggi, 10 siswa (41,67%) sedang, dan 6 siswa (25%) rendah. Penyajian keduanya menjaga transparansi metodologis dan keduanya konsisten berkategori Sedang.',
    followUpQuestion: 'Secara matematis, mengapa rata-rata N-Gain individual (0,52) bisa berbeda dari N-Gain rata-rata kelas (0,47)?',
  },
  {
    id: 'def-m18',
    number: 36,
    examinerId: 'methodology',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 61',
    question: 'Mengapa tidak dilakukan revisi akhir setelah uji beta, padahal ada 6 siswa yang memperoleh N-Gain kategori rendah?',
    requiredConcepts: [
      { label: 'Pengamatan langsung menunjukkan tidak ada kendala teknis penggunaan media di lab', keywords: ['kendala teknis', 'lancar', 'pengamatan', 'berjalan'] },
      { label: 'N-Gain rendah terkait pemahaman awal rendah (pretest 70–75) & durasi 1 pertemuan, bukan bug media', keywords: ['70', '75', 'pemahaman awal', 'satu pertemuan', 'pendampingan'] },
      { label: 'Uji beta difokuskan pada pretest-posttest tanpa angket respons siswa', keywords: ['tanpa angket', 'efektivitas', 'pretest', 'posttest'] },
    ],
    idealAnswer:
      'Pada subbab 4.3.5 (hal. 61), pengamatan langsung menunjukkan METABODY berjalan stabil tanpa kendala teknis dan seluruh siswa mampu menuntaskan keempat stasiun. Keenam siswa ber-N-Gain rendah semuanya memiliki skor pretest awal 70–75, yang pada pembahasan hal. 64 dikaitkan dengan kebutuhan waktu eksplorasi lebih panjang dan pendampingan guru (bukan kerusakan produk). Karena itu tidak diperlukan revisi teknis akhir, melainkan rekomendasi pedagogis multi-pertemuan di BAB V.',
    followUpQuestion: 'Apakah tidak adanya angket respons siswa membuat Anda kehilangan umpan balik usabilitas dari sudut pandang pengguna?',
  },

  // ==================== PENGUJI 3: CRITICAL (18 SOAL) ====================
  {
    id: 'def-c1',
    number: 37,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV subbab 4.4.3 hal. 64–65',
    question: 'Apa saja kelemahan atau keterbatasan penelitian Anda? Jawab dengan jujur dan akademis!',
    requiredConcepts: [
      { label: 'Tanpa kelompok kontrol & potensi testing effect', keywords: ['kelompok kontrol', 'testing effect', 'soal sama'] },
      { label: 'Hanya 1 pertemuan (3×40 menit) & subjek 27 siswa 1 kelas', keywords: ['1 pertemuan', 'satu pertemuan', '27', 'generalisasi'] },
      { label: 'Tanpa analisis butir empiris, 1 validator/bidang, & ceiling effect (pretest 81,11)', keywords: ['empiris', 'reliabilitas', '1 ahli', 'satu ahli', 'plafon', 'ceiling', '81,11'] },
    ],
    idealAnswer:
      'Saya mencatat tujuh keterbatasan secara transparan pada subbab 4.4.3 (hal. 64–65): (1) desain praeksperimen tanpa kelompok kontrol; (2) potensi testing effect karena soal pretest–posttest sama dalam 1 pertemuan; (3) durasi hanya 1 pertemuan 3×40 menit; (4) validitas tes baru telaah isi tanpa analisis butir empiris; (5) hanya 1 ahli materi & 1 ahli media tanpa angket respons siswa; (6) subjek terbatas 27 siswa dari 1 kelas di 1 sekolah; dan (7) rata-rata pretest sudah tinggi (81,11) sehingga muncul efek plafon.',
    followUpQuestion: 'Dari ketujuh keterbatasan tersebut, mana yang menurut Anda paling memengaruhi kekuatan kesimpulan penelitian?',
  },
  {
    id: 'def-c2',
    number: 38,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 64–65; BAB V hal. 66',
    question: 'Apakah peningkatan nilai dari 81,11 menjadi 90,00 sepenuhnya disebabkan oleh METABODY?',
    requiredConcepts: [
      { label: 'Jawaban jujur: belum dapat dipastikan sepenuhnya 100%', keywords: ['belum dapat dipastikan', 'tidak sepenuhnya', 'tidak 100%', 'bukan hanya'] },
      { label: 'Alasan: tanpa kelompok kontrol & potensi testing effect', keywords: ['kelompok kontrol', 'testing effect', 'praeksperimen'] },
      { label: 'Kesimpulan tetap proporsional dalam batas uji beta & didukung arah meta-analisis', keywords: ['proporsional', 'keterbatasan', 'uji beta', 'arah temuan'] },
    ],
    idealAnswer:
      'Belum dapat dipastikan sepenuhnya disebabkan oleh METABODY. Karena penelitian menggunakan desain praeksperimen one-group pretest-posttest tanpa kelompok kontrol dan memakai butir soal yang sama dalam satu pertemuan, sebagian peningkatan berpotensi dipengaruhi oleh testing effect atau faktor situasional lain. Oleh karena itu, pada BAB V hal. 66 kesimpulan efektivitas dibingkai secara proporsional bersama rujukan eksplisit ke keterbatasan subbab 4.4.3.',
    followUpQuestion: 'Kalau begitu, apa dasar Anda tetap menyimpulkan bahwa METABODY efektif?',
  },
  {
    id: 'def-c3',
    number: 39,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 34; BAB IV hal. 65',
    question: 'Instrumen tes Anda tidak melalui uji reliabilitas, tingkat kesukaran, dan daya beda empiris. Bagaimana Anda mempertanggungjawabkan validitasnya?',
    requiredConcepts: [
      { label: 'Validitas isi (expert judgment) oleh ahli materi IPA + kisi-kisi 7 indikator C2', keywords: ['validitas isi', 'telaah', 'ahli materi', 'kisi-kisi', 'c2', 'cp'] },
      { label: 'Butir tes dipisahkan dari kuis internal untuk cegah bias hafalan', keywords: ['berbeda', 'kuis', 'hafalan'] },
      { label: 'Mengakui keterbatasan psikometris empiris pada 4.4.3', keywords: ['keterbatasan', 'empiris', 'reliabilitas', 'peneliti selanjutnya'] },
    ],
    idealAnswer:
      'Pertanggungjawaban kualitas tes bertumpu pada validitas isi: seluruh 20 butir disusun sistematis dari CP IPA Fase D, buku teks Kurikulum Merdeka (Maryana dkk., 2024), dan pemetaan 7 indikator C2 (Tabel 3.4), dibedakan dari soal kuis media, serta ditelaah kesesuaian isinya oleh ahli materi sebelum uji beta. Saya mengakui jujur pada keterbatasan keempat (hal. 65) bahwa bukti psikometris empiris (reliabilitas, tingkat kesukaran, daya beda) belum dilakukan dan perlu ditempuh pada studi lanjutan.',
    followUpQuestion: 'Jika rata-rata pretest sudah 81,11, mungkinkah soal tes Anda terlalu mudah (tingkat kesukaran rendah)?',
  },
  {
    id: 'def-c4',
    number: 40,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 64–65',
    question: 'Nilai pretest rata-rata sudah 81,11 dan 85,19% siswa sudah melampaui KKM 75 sebelum memakai METABODY. Untuk apa lagi media ini dikembangkan jika siswa sudah pintar?',
    requiredConcepts: [
      { label: 'Masih ada 4 siswa belum tuntas KKM & 24 siswa belum mencapai penguasaan penuh', keywords: ['belum tuntas', 'ruang peningkatan', '96,30', '26'] },
      { label: 'Hasil tetap naik signifikan +8,89 poin (23 dari 24 siswa naik, 0 turun, r = 0,61)', keywords: ['90,00', '8,89', '23', '0,61', 'signifikan'] },
      { label: 'Mengakui ceiling effect sebagai keterbatasan dan pentingnya variasi karakteristik siswa', keywords: ['ceiling', 'plafon', 'keterbatasan', 'sekolah lain'] },
    ],
    idealAnswer:
      'Meskipun 85,19% siswa telah mencapai KKM 75 pada pretest, penguasaan konsep masih menyisakan ruang perbaikan — terbukti 23 dari 24 siswa yang belum bernilai 100 mengalami kenaikan skor hingga rata-rata kelas melonjak ke 90,00 dan ketuntasan KKM mencapai 96,30% (26 dari 27 siswa) dengan effect size besar (r = 0,61). Saya juga mengakui secara objektif pada keterbatasan ketujuh bahwa kondisi pretest tinggi menimbulkan efek plafon, sehingga di masa depan uji coba sebaiknya dilakukan sebelum materi diajarkan atau di sekolah dengan baseline beragam.',
    followUpQuestion: 'Ada 1 siswa (MAG) yang skornya tetap 70 (di bawah KKM) dari pretest sampai posttest. Mengapa media Anda tidak membantunya?',
  },
  {
    id: 'def-c5',
    number: 41,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 54, 56 vs Lampiran 4 hal. 77',
    question: '[Audit Naskah] Di Lampiran 4 hal. 77, ahli materi menulis DUA saran: penambahan 5 saraf kulit DAN "Proses difusi O₂ di alveolus diperjelas". Mengapa saran kedua tidak ada di Tabel 4.2 dan 4.6?',
    requiredConcepts: [
      { label: 'Mengakui ketidaksinkronan dokumentasi antara Lampiran 4 dan Tabel 4.2/4.6', keywords: ['tidak sinkron', 'belum tercatat', 'lampiran 4', 'mengakui', 'klarifikasi'] },
      { label: 'Menjelaskan fokus revisi visual yang didokumentasikan (5 saraf kulit)', keywords: ['5 saraf', 'kulit', 'tabel 4.6'] },
      { label: 'Komitmen menyelaraskan tabel revisi dan keterangan difusi O₂ pada revisi pascasidang', keywords: ['revisi naskah', 'selaraskan', 'lengkapi', 'perbaiki'] },
    ],
    idealAnswer:
      'Terima kasih atas ketelitian Bapak/Ibu Penguji. Saya mengakui adanya ketidaksinkronan pencatatan antara lembar asli Lampiran 4 hal. 77 dan rekapitulasi Tabel 4.2 serta 4.6 di BAB IV. Poin pertama (5 reseptor saraf kulit) telah direvisi dan didokumentasikan pada Gambar 4.32, sedangkan poin kedua ("Proses difusi O₂ di alveolus diperjelas") terlewat dimasukkan ke tabel naskah. Saya siap melengkapi pencatatan serta dokumentasi revisinya secara transparan pada perbaikan naskah pascasidang.',
    followUpQuestion: 'Apakah Anda menemukan ketidaksinkronan administratif lain pada bagian lampiran Anda?',
  },
  {
    id: 'def-c6',
    number: 42,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 54 vs Lampiran 5 hal. 80',
    question: '[Audit Naskah] Di BAB IV hal. 54 tertulis validasi Ahli Media tanggal 1 Desember 2026, tapi di tanda tangan Lampiran 5 hal. 80 tertulis 2-12-2026 (sama dengan tanggal uji beta). Mana yang benar?',
    requiredConcepts: [
      { label: 'Mengakui perbedaan tanggal antara narasi BAB IV dan tanda tangan Lampiran 5', keywords: ['berbeda', '1 desember', '2 desember', 'mengakui'] },
      { label: 'Menjelaskan kronologi aktual (penilaian substansi selesai & layak tanpa revisi sebelum uji beta)', keywords: ['tanpa revisi', 'sebelum uji beta', 'penandatanganan', 'administratif'] },
      { label: 'Siap menyelaraskan tanggal di naskah sesuai bukti otentik lampiran', keywords: ['selaraskan', 'perbaiki', 'lampiran'] },
    ],
    idealAnswer:
      'Saya mengakui adanya perbedaan penulisan tanggal antara narasi BAB IV hal. 54 (1 Desember 2026) dan tanggal tanda tangan validator ahli media pada Lampiran 5 hal. 80 (2 Desember 2026). Secara substansi, ahli media menyatakan METABODY layak tanpa revisi sehingga langsung dapat digunakan pada uji beta 2 Desember 2026. Untuk konsistensi dokumen ilmiah, tanggal pada narasi BAB IV akan saya selaraskan dengan bukti otentik pada Lampiran 5 saat revisi naskah.',
    followUpQuestion: 'Bagaimana Anda memastikan kronologi Alessi & Trollip (uji alpha sebelum uji beta) tidak dilanggar jika tanggalnya sama?',
  },
  {
    id: 'def-c7',
    number: 43,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 52 vs hal. 65',
    question: '[Audit Naskah] Di keterbatasan kelima hal. 65 tertulis "tanpa melibatkan guru sebagai validator praktisi", padahal Ahli Materi Anda adalah guru IPA SMPN 25 Malang. Bukankah itu kontradiktif?',
    requiredConcepts: [
      { label: 'Ahli materi memang Ibu Endang Setyawati (Guru IPA SMPN 25 Malang)', keywords: ['endang', 'guru ipa', 'ahli materi'] },
      { label: 'Maksud frasa: belum ada validasi praktisi/kepraktisan terpisah maupun ahli materi dosen/akademisi', keywords: ['terpisah', 'kepraktisan', 'instrumen praktisi', 'akademisi', 'dosen'] },
      { label: 'Siap memperjelas redaksi keterbatasan kelima agar tidak multitafsir', keywords: ['redaksi', 'perjelas', 'multitafsir'] },
    ],
    idealAnswer:
      'Pengamatan yang sangat tajam. Ibu Endang Setyawati memang guru IPA SMPN 25 Malang, tetapi dalam penelitian ini beliau mengisi instrumen validasi materi (18 butir isi, penyajian, bahasa), belum ada instrumen uji kepraktisan praktisi terpisah maupun validator materi dari akademisi/dosen IPA. Redaksi pada keterbatasan kelima akan saya pertajam agar lebih presisi sehingga tidak terkesan kontradiktif.',
    followUpQuestion: 'Apakah tidak lebih kuat jika ahli materi berasal dari dosen Biologi/IPA dan guru IPA berperan sebagai validator praktisi?',
  },
  {
    id: 'def-c8',
    number: 44,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 65; BAB V hal. 66–67',
    question: 'Apakah hasil penelitian pada 27 siswa kelas VIII-C SMPN 25 Malang dapat digeneralisasikan untuk seluruh siswa kelas VIII SMP?',
    requiredConcepts: [
      { label: 'Tidak dapat digeneralisasikan secara luas', keywords: ['tidak dapat digeneralisasikan', 'belum dapat', 'tidak bisa'] },
      { label: 'Alasan: subjek hanya 27 siswa, 1 kelas, 1 sekolah dengan karakteristik spesifik', keywords: ['27', 'satu kelas', 'satu sekolah', 'karakteristik'] },
      { label: 'Kesimpulan dibatasi spesifik pada SMPN 25 Malang & perlu uji lintas sekolah', keywords: ['smpn 25', '25 malang', 'sekolah lain', 'peneliti selanjutnya'] },
    ],
    idealAnswer:
      'Tidak dapat digeneralisasikan. Subjek uji beta terbatas pada 27 siswa dari satu kelas di satu sekolah dengan karakteristik awal tertentu (pretest 81,11 dan fasilitas 2 lab komputer). Oleh karena itu, pada BAB IV hal. 65 dan Kesimpulan BAB V hal. 66 saya membatasi klaim efektivitas secara spesifik pada peserta didik kelas VIII SMP Negeri 25 Malang, dan menyarankan pengujian lintas sekolah untuk studi selanjutnya.',
    followUpQuestion: 'Kalau tidak bisa digeneralisasikan, lalu apa manfaat produk ini bagi sekolah lain di MGMP IPA?',
  },
  {
    id: 'def-c9',
    number: 45,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 60–61',
    question: '[Pertanyaan Jebakan] Hasil uji Wilcoxon Anda p < 0,001 dan N-Gain 0,52. Apakah itu berarti nilai siswa naik 52 poin dan peningkatannya sangat tinggi?',
    requiredConcepts: [
      { label: 'Meluruskan: kenaikan mentah hanya 8,89 poin (81,11 → 90,00), bukan 52 poin', keywords: ['8,89', 'bukan 52', '81,11', '90,00'] },
      { label: 'N-Gain 0,52 berarti menutup 52% ruang peningkatan tersisa (kategori Sedang)', keywords: ['52%', 'ruang peningkatan', 'sedang'] },
      { label: 'p < 0,001 menunjukkan signifikansi statistik, bukan otomatis kategori peningkatan tinggi', keywords: ['signifikansi', 'bukan berarti tinggi', 'berbeda'] },
    ],
    idealAnswer:
      'Tidak tepat jika diartikan demikian, Bapak/Ibu. Pertama, kenaikan skor mentah rata-rata adalah 8,89 poin (dari 81,11 ke 90,00), bukan 52 poin. Nilai N-Gain 0,52 berarti secara rata-rata siswa berhasil menutup 52% dari sisa ruang peningkatan menuju skor 100, yang termasuk kategori Sedang (0,3 ≤ g < 0,7). Kedua, p < 0,001 menunjukkan perbedaan tersebut signifikan dan konsisten secara statistik, bukan berarti kategori N-Gain-nya tinggi.',
    followUpQuestion: 'Mengapa penting membedakan antara signifikansi statistik (p-value) dengan signifikansi praktis (effect size & N-Gain)?',
  },
  {
    id: 'def-c10',
    number: 46,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB IV hal. 63',
    question: 'Di BAB II Anda membahas konflik kognitif Piaget dan keterlibatan unsur game. Apakah data penelitian Anda benar-benar membuktikan kedua hal tersebut terjadi?',
    requiredConcepts: [
      { label: 'Mengakui jujur bahwa ekuilibrasi & keterlibatan/motivasi tidak diukur secara langsung', keywords: ['tidak diukur', 'secara langsung', 'dugaan', 'teoretis'] },
      { label: 'Yang diukur langsung hanyalah kelayakan produk dan skor pemahaman konsep (pretest–posttest)', keywords: ['pemahaman konsep', 'pretest', 'posttest', 'kelayakan'] },
      { label: 'Menjadi dasar saran mengukur variabel motivasi & keterlibatan di BAB V', keywords: ['motivasi', 'keterlibatan', 'peneliti selanjutnya', 'bab v'] },
    ],
    idealAnswer:
      'Tidak secara langsung. Sebagaimana saya tulis secara hati-hati di BAB IV hal. 63, penjelasan bahwa ketidaksesuaian prediksi memicu ekuilibrasi Piaget serta unsur game menjaga keterlibatan merupakan interpretasi teoretis — kedua mekanisme tersebut tidak diukur langsung dengan instrumen terpisah. Instrumen uji beta hanya mengukur pemahaman konsep (pretest–posttest). Karena itu di BAB V hal. 67 saya menyarankan peneliti selanjutnya mengukur variabel motivasi dan keterlibatan belajar.',
    followUpQuestion: 'Bagaimana cara mengukur keterlibatan atau proses perubahan konsepsi POE jika penelitian ini dilanjutkan?',
  },
  {
    id: 'def-c11',
    number: 47,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 64',
    question: 'Bagaimana Anda menjelaskan fakta bahwa 1 dari 4 siswa (25%) justru memperoleh N-Gain kategori rendah?',
    requiredConcepts: [
      { label: 'Keenam siswa memiliki pretest 70–75 (termasuk seluruh siswa pretest 70)', keywords: ['70', '75', 'enam', '6', 'pretest rendah'] },
      { label: 'Butuh waktu eksplorasi lebih lama & pendampingan guru (1 pertemuan terlalu padat)', keywords: ['waktu', 'pendampingan', 'satu pertemuan', 'wouters'] },
      { label: 'Perkembangan operasional formal belum merata (Inhelder & Piaget, 1958)', keywords: ['operasional formal', 'belum merata', 'transisi', 'piaget'] },
    ],
    idealAnswer:
      'Keenam siswa (25%) yang mendapat N-Gain rendah seluruhnya berasal dari kelompok skor awal rendah (pretest 70–75), termasuk satu siswa (MAG) yang tetap 70. Di BAB IV hal. 64, hal ini dijelaskan melalui tiga faktor: (1) siswa dengan pemahaman awal lebih rendah memerlukan waktu eksplorasi dan bimbingan lebih intensif untuk menuntaskan alur POE; (2) durasi 1 pertemuan 3×40 menit belum seideal anjuran multi-sesi Wouters dkk. (2013); dan (3) kemampuan berpikir abstrak siswa usia 13–14 tahun memang belum merata (Inhelder & Piaget, 1958).',
    followUpQuestion: 'Apakah artinya METABODY hanya cocok untuk siswa berkemampuan awal menengah ke atas?',
  },
  {
    id: 'def-c12',
    number: 48,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 52 (Gambar 4.5) vs BAB II hal. 15',
    question: '[Audit Naskah] Pada tangkapan layar METABODY Gambar 4.5 tertulis "ALUR SIMULASI (ALESSI & TROLLIP, 2001): Prediksi → Eksplorasi → Penjelasan → Kuis C2". Bukankah POE itu teori White & Gunstone (1992)?',
    requiredConcepts: [
      { label: 'Membedakan tepat: Alessi & Trollip (2001) adalah model pengembangan & simulasi', keywords: ['alessi', 'model pengembangan', 'simulasi'] },
      { label: 'Strategi Prediksi–Eksplorasi–Penjelasan (POE) berasal dari White & Gunstone (1992)', keywords: ['white', 'gunstone', '1992', 'poe'] },
      { label: 'Mengakui ketidaktepatan label pada antarmuka Gambar 4.5 & siap memperbaikinya', keywords: ['label', 'gambar 4.5', 'perbaiki', 'klarifikasi'] },
    ],
    idealAnswer:
      'Benar sekali, Bapak/Ibu. Secara teoretis di BAB II hal. 15 telah ditegaskan bahwa alur Prediksi–Eksplorasi–Penjelasan (POE) berasal dari White & Gunstone (1992), sedangkan Alessi & Trollip (2001) adalah model pengembangan multimedia dan klasifikasi simulasi. Label pada jendela CP & Tujuan di Gambar 4.5 kurang presisi karena menyatukan kedua rujukan tersebut dan akan saya perbaiki agar konsisten dengan BAB II.',
    followUpQuestion: 'Apa dampaknya jika kesalahan sitasi kecil di antarmuka media tidak diperbaiki sebelum dibagikan ke guru?',
  },
  {
    id: 'def-c13',
    number: 49,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 5; BAB III hal. 38–39; BAB V hal. 66',
    question: 'Coba buktikan konsistensi antara Rumusan Masalah, Metode Analisis, dan Kesimpulan dalam skripsi Anda!',
    requiredConcepts: [
      { label: 'RM 1 (Kelayakan) → Angket 18 & 27 butir (Arikunto) → 95,56% & 98,52% (Sangat Layak)', keywords: ['kelayakan', '95,56', '98,52', 'arikunto', 'angket'] },
      { label: 'RM 2 (Efektivitas) → 20 soal Pretest-Posttest (Wilcoxon & N-Gain) → p < 0,001 & g = 0,52', keywords: ['efektivitas', 'wilcoxon', '0,001', '0,52', 'n-gain'] },
      { label: 'Tepat 2 kesimpulan menjawab 2 rumusan masalah tanpa melebar keluar jalur', keywords: ['dua', '2', 'kesimpulan', 'konsisten'] },
    ],
    idealAnswer:
      'Konsistensi vertikal skripsi ini terjaga ketat: Rumusan Masalah 1 (kelayakan) dijawab melalui angket validasi ahli materi 18 butir & ahli media 27 butir dengan kriteria Arikunto, menghasilkan 95,56% & 98,52% (Sangat Layak), lalu disimpulkan pada Kesimpulan 1. Rumusan Masalah 2 (efektivitas) dijawab lewat tes 20 soal C2 dengan Shapiro-Wilk, Wilcoxon (Z = −4,247; p < 0,001; r = 0,61), dan N-Gain (0,52 — Sedang), lalu disimpulkan secara hati-hati pada Kesimpulan 2.',
    followUpQuestion: 'Apakah ada bagian di BAB V yang menyimpulkan sesuatu yang tidak pernah ditanyakan di Rumusan Masalah?',
  },
  {
    id: 'def-c14',
    number: 50,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB I hal. 7–8; BAB IV hal. 55',
    question: 'Ahli media memberi skor 4 pada butir "Maintainable" dan "Pemaketan satu berkas" (Lampiran 5). Menurut Anda apa alasannya?',
    requiredConcepts: [
      { label: 'Satu berkas HTML5 sangat praktis untuk pengguna luring di lab sekolah', keywords: ['praktis', 'luring', 'offline', 'satu berkas'] },
      { label: 'Trade-off: seluruh HTML, CSS, SVG, dan JS menyatu sehingga sedikit lebih menantang saat pemeliharaan kode skala besar', keywords: ['menyatu', 'pemeliharaan', 'maintainable', 'kode', 'edit', 'trade-off'] },
    ],
    idealAnswer:
      'Penilaian tersebut sangat logis sebagai konsekuensi arsitektur single-file HTML5. Bagi guru dan laboratorium komputer SMP, pemaketan satu berkas sangat unggul karena bebas instalasi dan berjalan luring. Namun dari sudut pandang rekayasa perangkat lunak, menyatukan seluruh markup, CSS, SVG, dan JavaScript dalam satu berkas memang membuat proses pemeliharaan/pembaruan kode (maintainability) sedikit lebih menantang dibanding arsitektur modular — sehingga sangat wajar ahli media memberi skor 4 pada dua butir tersebut.',
    followUpQuestion: 'Bagaimana cara Anda menjaga agar berkas HTML5 tersebut tetap bisa dikembangkan ulang (reusable) oleh pengembang lain?',
  },
  {
    id: 'def-c15',
    number: 51,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB V hal. 67',
    question: 'Di BAB V Anda menyarankan peserta didik tidak sekadar mengejar skor dan badge. Bukankah unsur skor dan badge itu justru Anda sendiri yang membuatnya?',
    requiredConcepts: [
      { label: 'Skor dan badge adalah pemantik motivasi ekstrinsik awal (game elements)', keywords: ['motivasi', 'keterlibatan', 'game', 'pemantik'] },
      { label: 'Penguncian tahap POE + umpan balik kuis + Info Organ menjaga agar tetap berorientasi konsep', keywords: ['penguncian', 'poe', 'umpan balik', 'info organ', 'konsep'] },
      { label: 'Saran BAB V adalah panduan sikap belajar agar gamifikasi tidak disalahgunakan jadi sekadar klik cepat', keywords: ['saran', 'sikap belajar', 'cermat', 'mendalam'] },
    ],
    idealAnswer:
      'Benar — skor dan badge dirancang sebagai elemen game (Prensky, 2001) untuk menjaga keterlibatan dan memberi umpan balik pencapaian. Namun dalam praktik belajar, selalu ada risiko peserta didik hanya mengejar lencana tanpa membaca penjelasan secara saksama. Karena itu, secara desain saya mengunci tahap POE dan meniadakan timer, lalu secara pedagogis di BAB V hal. 67 saya menekankan agar siswa memanfaatkan umpan balik kuis dan Info Organ untuk memperbaiki konsep yang keliru.',
    followUpQuestion: 'Apakah Anda pernah mengamati ada siswa yang asal klik saat uji beta demi cepat mendapat badge?',
  },
  {
    id: 'def-c16',
    number: 52,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 19; BAB IV hal. 56',
    question: 'Kulit memiliki 5 reseptor saraf (sentuhan, tekanan, getaran, suhu, nyeri) yang Anda tambahkan atas saran ahli materi. Bukankah reseptor saraf itu termasuk sistem indra/saraf, bukan sistem ekskresi?',
    requiredConcepts: [
      { label: 'Betul, reseptor saraf berkaitan dengan fungsi kulit sebagai indra peraba', keywords: ['indra', 'saraf', 'peraba', 'reseptor'] },
      { label: 'Penambahan melengkapi keutuhan anatomi penampang kulit (BAB IV hal. 62)', keywords: ['anatomi', 'melengkapi', 'struktur', 'penampang'] },
      { label: 'Fokus materi & simulasi tetap pada ekskresi keringat dan termoregulasi', keywords: ['fokus', 'ekskresi', 'keringat', 'termoregulasi'] },
    ],
    idealAnswer:
      'Tepat sekali, reseptor saraf secara fisiologis merupakan komponen sistem indra/saraf, terutama saraf suhu yang berperan mendeteksi perubahan temperatur lingkungan sebelum tubuh merespons. Seperti saya jelaskan pada BAB IV hal. 62, penambahan lima reseptor tersebut dilakukan untuk memenuhi saran ahli materi demi kelengkapan anatomi penampang kulit sesuai buku SMP, sementara fokus utama simulasi dan kuis tetap pada peran kulit sebagai organ ekskresi dan pengatur suhu tubuh.',
    followUpQuestion: 'Di antara 5 reseptor saraf tersebut, mana yang paling berkaitan langsung dengan simulasi slider suhu 15–42°C?',
  },
  {
    id: 'def-c17',
    number: 53,
    examinerId: 'critical',
    difficulty: 2,
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 38; BAB IV hal. 58–59',
    question: 'Jika hasil uji Shapiro-Wilk kemarin ternyata normal (p > 0,05), apakah alur analisis data Anda akan berubah?',
    requiredConcepts: [
      { label: 'Ya, uji hipotesis akan menggunakan Paired Sample t-Test (parametrik)', keywords: ['paired sample t-test', 't-test', 'parametrik'] },
      { label: 'Rumus effect size juga akan menyesuaikan (misal Cohen’s d, bukan r = |Z|/√N)', keywords: ['effect size', 'cohen', 'berbeda', 'disesuaikan'] },
      { label: 'Uji N-Gain tetap digunakan untuk melihat kategori besarnya peningkatan', keywords: ['n-gain', 'tetap', 'hake'] },
    ],
    idealAnswer:
      'Ya, sesuai alur keputusan pada BAB III subbab 3.5 hal. 38, uji normalitas Shapiro-Wilk justru berfungsi sebagai penentu jalur uji hipotesis. Jika data pretest dan posttest berdistribusi normal (p > 0,05), maka uji hipotesis menggunakan uji parametrik Paired Sample t-Test, bukan Wilcoxon Signed Rank Test, sementara uji N-Gain tetap digunakan untuk mengetahui kategori besarnya peningkatan pemahaman konsep.',
    followUpQuestion: 'Mengapa pada penelitian pendidikan sering terjadi distribusi skor posttest tidak normal?',
  },
  {
    id: 'def-c18',
    number: 54,
    examinerId: 'critical',
    difficulty: 3,
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 57–60 (Tabel 4.7 & 4.10)',
    question: '[Pertanyaan Tajam] Pada Tabel 4.7 ada 4 siswa dengan nilai tetap (APA, KA1, MSM, dan MAG). Mengapa di Tabel 4.10 Wilcoxon hanya tertulis Ties = 1, bukan Ties = 4?',
    requiredConcepts: [
      { label: '3 siswa (APA, KA1, MSM) punya pretest 100 → sudah dikeluarkan sebelum uji Wilcoxon', keywords: ['3', 'tiga', '100', 'dikeluarkan', 'apa', 'ka1', 'msm'] },
      { label: 'Dari n = 24 yang dianalisis, hanya 1 siswa (MAG: 70→70) yang nilainya sama (Tie)', keywords: ['24', '1', 'mag', '70', 'tie'] },
      { label: 'Sisanya 23 siswa seluruhnya berada pada Positive Ranks (posttest > pretest)', keywords: ['23', 'positive ranks', 'naik'] },
    ],
    idealAnswer:
      'Karena 3 dari 4 siswa yang nilainya tetap (APA, KA1, dan MSM) sudah memperoleh skor maksimal 100 sejak pretest sehingga dikeluarkan sebelum uji normalitas dan Wilcoxon (n = 24). Dari 24 data yang masuk ke uji Wilcoxon (Tabel 4.10), 23 siswa masuk Positive Ranks (posttest > pretest), 0 siswa Negative Ranks, dan tepat 1 siswa yang menjadi Ties — yaitu peserta didik kode MAG dengan skor pretest 70 dan posttest 70.',
    followUpQuestion: 'Ketelitian membaca Tabel 4.7 dan 4.10 Anda sangat baik. Apa rencana tindak lanjut Anda untuk penelitian pascasarjana atau publikasi jurnal dari skripsi ini?',
  },
];
