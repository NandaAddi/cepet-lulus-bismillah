import type { StudentScoreRow } from '../types/thesis';

export const THESIS_IDENTITY = {
  appName: 'THE THESIS ACADEMY',
  tagline: 'Understand Your Research. Defend Your Knowledge.',
  subtitle: 'An Interactive Academic Learning Experience',
  studentName: 'Nanda Addi Wijaya',
  nim: '230121606125',
  program: 'S1 Teknologi Pendidikan',
  department: 'Departemen Teknologi Pendidikan, Fakultas Ilmu Pendidikan',
  university: 'Universitas Negeri Malang',
  year: 2026,
  advisor: 'Dr. Yerry Soepriyanto, S.T., M.T.',
  advisorNip: '197409082006041001',
  materialValidator: 'Endang Setyawati, S.Pd., M.M. (Guru IPA SMP Negeri 25 Malang)',
  mediaValidator: 'Eka Pramono Adi, S.IP., M.Si. (Dosen Departemen Teknologi Pendidikan UM)',
  school: 'SMP Negeri 25 Malang (NPSN 20561785)',
  schoolAddress: 'Perumahan Villa Bukit Tidar, Kel. Merjosari, Kec. Lowokwaru, Kota Malang, Jawa Timur 65144',
  betaDate: 'Rabu, 2 Desember 2026 (Semester Ganjil 2026/2027)',
  title:
    'Pengembangan Game Simulasi Materi Sistem Ekskresi Manusia untuk Meningkatkan Pemahaman Konsep Peserta Didik Kelas VIII SMP',
  productName: 'METABODY (Game Simulasi Sistem Ekskresi Manusia)',
  motto:
    'Your goal is not to memorize your thesis. Your goal is to understand every decision behind it.',
};

export interface OverviewQuestion {
  id: string;
  number: string;
  question: string;
  citation: string;
  shortAnswer: string;
  academicRationale: string;
  evidence: string;
}

export const OVERVIEW_QUESTIONS: OverviewQuestion[] = [
  {
    id: 'oq-1',
    number: '01',
    question: 'Apa masalah utama penelitian?',
    citation: 'BAB I hal. 1–3',
    shortAnswer:
      'Pemahaman konsep peserta didik kelas VIII pada materi sistem ekskresi manusia belum utuh, khususnya pada aspek proses fisiologis yang mikroskopis dan tidak kasatmata, karena pembelajaran masih bertumpu pada hafalan, buku teks, gambar statis, dan video.',
    academicRationale:
      'Secara makro, hasil PISA 2022 (OECD, 2023) menunjukkan hanya sekitar 34% peserta didik Indonesia mencapai kemahiran sains minimal Level 2 (rata-rata OECD 76%). Secara empiris di lapangan, studi pendahuluan di SMP Negeri 25 Malang menemukan bahwa siswa mampu menghafal nama organ dan zat sisa, tetapi kesulitan menjelaskan proses pembentukan urine serta peran hati, kulit, dan paru-paru sebagai organ ekskresi. Sementara itu, dua laboratorium komputer yang tersedia di sekolah belum dimanfaatkan optimal untuk simulasi IPA.',
    evidence:
      'PISA 2022: 34% vs 76% OECD; Baharuddin & Maturahmah (2025): miskonsepsi 31%; Dahlina dkk. (2019): miskonsepsi 21,14% (terbanyak pengeluaran keringat & zat warna empedu).',
  },
  {
    id: 'oq-2',
    number: '02',
    question: 'Mengapa sistem ekskresi manusia dipilih?',
    citation: 'BAB I hal. 1–2; BAB II hal. 18–21',
    shortAnswer:
      'Karena proses sistem ekskresi berlangsung di dalam tubuh, berukuran mikroskopis, tidak dapat diamati langsung di ruang kelas, dan memiliki tingkat miskonsepsi yang tinggi di jenjang SMP.',
    academicRationale:
      'Sesuai Keputusan Kepala BSKAP No. 046/H/KR/2025 tentang Capaian Pembelajaran IPA Fase D dan buku teks IPA Kelas VIII Edisi Revisi Bab II (Maryana dkk., 2024), peserta didik harus menganalisis keterkaitan struktur, fungsi, proses, dan gangguan pada ginjal, kulit, paru-paru, dan hati. Proses seperti filtrasi glomerulus, difusi gas alveolus, termoregulasi kulit, dan perombakan eritrosit di hati tidak bisa dilihat mata telanjang sehingga sangat rentan miskonsepsi jika hanya diajarkan secara verbal.',
    evidence:
      'Dahlina dkk. (2019) melaporkan miskonsepsi terbanyak pada pengeluaran keringat dan kesalahan terbanyak pada zat warna empedu (bilirubin).',
  },
  {
    id: 'oq-3',
    number: '03',
    question: 'Mengapa peserta didik kelas VIII?',
    citation: 'BAB I hal. 2, 9; BAB III hal. 25, 30',
    shortAnswer:
      'Pertama, secara kurikuler materi sistem ekskresi manusia diajarkan pada kelas VIII (Fase D, Bab II Buku IPA Kelas VIII). Kedua, secara kognitif usia 13–14 tahun berada pada awal tahap operasional formal yang membutuhkan jembatan visual konkret.',
    academicRationale:
      'Menurut Inhelder & Piaget (1958), remaja usia 13–14 tahun mulai memasuki tahap operasional formal (mampu berpikir abstrak dan bernalar hipotetis-deduktif), namun perkembangannya belum merata karena sebagian masih berada dalam masa transisi dari tahap operasional konkret. Game simulasi menyediakan visualisasi konkret sebagai jangkar berpikir sekaligus ruang eksperimen variabel untuk melatih penalaran hipotetis-deduktif.',
    evidence:
      'Subjek uji beta: 27 peserta didik kelas VIII-C SMP Negeri 25 Malang semester ganjil 2026/2027 (BAB I hal. 9; BAB III hal. 29–30).',
  },
  {
    id: 'oq-4',
    number: '04',
    question: 'Mengapa menggunakan game simulasi?',
    citation: 'BAB I hal. 3; BAB II hal. 13–15',
    shortAnswer:
      'Game simulasi memadukan kekuatan model simulasi (manipulasi variabel & pengamatan sebab-akibat tanpa risiko) dengan unsur permainan (misi, aturan bertahap, tantangan, umpan balik, badge) agar keterlibatan belajar tetap terjaga.',
    academicRationale:
      'Simulasi saja efektif memvisualisasikan fenomena mikroskopis, tetapi perlu dukungan instruksional agar tidak sekadar menjadi tontonan. Pengemasan menjadi game simulasi menjaga motivasi intrinsik sekaligus memberi siklus belajar aktif (penilaian pengguna → perilaku → umpan balik → debriefing menurut Garris dkk., 2002).',
    evidence:
      'Meta-analisis D’Angelo dkk. (2014): simulasi g = 0,62; simulasi + dukungan instruksional tambahan g = 0,49. Clark dkk. (2016): game digital g = 0,33. Sitzmann (2011): deklaratif +11%, prosedural +14%, retensi +9%.',
  },
  {
    id: 'oq-5',
    number: '05',
    question: 'Mengapa menggunakan METABODY?',
    citation: 'BAB I hal. 3, 6–8; BAB IV hal. 40–51',
    shortAnswer:
      'METABODY dirancang khusus menjawab kebutuhan lokal SMPN 25 Malang: satu berkas HTML5 luring (offline) tanpa instalasi yang memadukan 4 organ ekskresi, alur POE terkunci bertahap, manipulasi variabel real-time, dan kuis 7 indikator C2.',
    academicRationale:
      'METABODY mengusung antarmuka layar penuh tanpa gulir (zero-scroll) gaya paper cut-out yang ramah untuk layar lab komputer (1280×720 hingga 1920×1080). Secara sadar METABODY meniadakan nyawa, batas waktu, dan kompetisi antarpemain agar peserta didik fokus memahami konsep alih-alih terburu-buru mengejar kecepatan.',
    evidence:
      '4 stasiun: Nephron Core (Ginjal), Dermis Shield (Kulit), Alveoli Airway (Paru-paru), Hepar Lab (Hati); masing-masing memiliki 4 tab terkunci: Prediksi → Eksplorasi → Penjelasan → Kuis.',
  },
  {
    id: 'oq-6',
    number: '06',
    question: 'Mengapa menggunakan model Alessi & Trollip?',
    citation: 'BAB II hal. 10–11; BAB III hal. 24',
    shortAnswer:
      'Karena model Alessi & Trollip (2001) sejak awal dirancang khusus untuk pengembangan multimedia pembelajaran interaktif — termasuk simulasi dan permainan — bukan model instruksional umum seperti ADDIE atau 4-D.',
    academicRationale:
      'Model ini memiliki 3 tahap terfokus (Planning, Design, Development) yang secara eksplisit memuat aktivitas teknis multimedia (style manual, flowchart, storyboard, prototipe, produksi grafis/audio/kode, uji alpha, uji beta) serta 3 atribut penyeluruh (Standards, Ongoing Evaluation, Project Management) yang bersifat iteratif untuk menyempurnakan logika simulasi.',
    evidence:
      'Didukung preseden penelitian IPA SMP oleh Hotimah & Muhtadi (2017) yang menghasilkan multimedia layak dan meningkatkan pemahaman siswa.',
  },
  {
    id: 'oq-7',
    number: '07',
    question: 'Apa tujuan penelitian?',
    citation: 'BAB I hal. 5',
    shortAnswer:
      'Terdapat tepat dua tujuan pengembangan yang sejajar dengan dua rumusan masalah: (1) menghasilkan METABODY yang layak menurut ahli materi dan ahli media, serta (2) mengetahui efektivitas METABODY dalam meningkatkan pemahaman konsep peserta didik kelas VIII SMPN 25 Malang.',
    academicRationale:
      'Kedua tujuan tersebut memisahkan secara tegas antara uji kelayakan produk (uji alpha melalui validasi ahli) dan uji efektivitas empiris pada pengguna sasaran (uji beta melalui pretest–posttest).',
    evidence:
      'Tujuan 1 terjawab: Ahli Materi 95,56% & Ahli Media 98,52% (Sangat Layak). Tujuan 2 terjawab: Wilcoxon Z = −4,247, p < 0,001, r = 0,61 (Besar), N-Gain = 0,52 (Sedang).',
  },
  {
    id: 'oq-8',
    number: '08',
    question: 'Apa kontribusi penelitian?',
    citation: 'BAB I hal. 5–6',
    shortAnswer:
      'Secara teoretis memperkaya kawasan pengembangan Teknologi Pendidikan; secara praktis memberi solusi nyata bagi siswa, guru IPA, sekolah, dan peneliti selanjutnya.',
    academicRationale:
      'Kontribusi teoretis terletak pada sintesis model Alessi & Trollip (2001), strategi POE (White & Gunstone, 1992), unsur game Prensky (2001), teori Piaget & Mayer, serta pemetaan evaluasi pada 7 indikator C2 Anderson & Krathwohl (2001). Secara praktis, sekolah dapat mengoptimalkan laboratorium komputer secara luring tanpa biaya instalasi tambahan.',
    evidence:
      'Dinyatakan eksplisit pada subbab 1.4.1 (Manfaat Teoretis) dan 1.4.2 (Manfaat Praktis untuk peserta didik, pendidik, sekolah, peneliti selanjutnya).',
  },
  {
    id: 'oq-9',
    number: '09',
    question: 'Apa kebaruan atau research gap?',
    citation: 'BAB I hal. 4; BAB II hal. 21–23',
    shortAnswer:
      'Penelitian terdahulu umumnya hanya fokus pada satu organ atau menekankan penyajian konten/visualisasi; belum ada yang menyatukan 4 organ ekskresi, manipulasi variabel real-time, alur POE terkunci bertahap bernuansa game, dan kuis 7 indikator C2 berbasis model Alessi & Trollip untuk SMP.',
    academicRationale:
      'Dari telaah 7 penelitian terdahulu (Tabel 2.3), ditemukan 5 celah (BAB II hal. 22): (1) fokus parsial pada 1 organ (mis. Lubbiyah dkk. 2023 fokus ginjal); (2) media web/AR menekankan visualisasi konten bukan manipulasi variabel real-time berbentuk game; (3) belum ada alur POE terkunci dengan perbandingan prediksi vs fakta; (4) evaluasi umumnya hasil belajar umum tanpa pemetaan 7 indikator C2; (5) sebagian lab virtual untuk SMA dan model Alessi & Trollip belum diterapkan pada materi sistem ekskresi.',
    evidence:
      'Perbandingan langsung dengan Zalukhu dkk. (2022), Lubbiyah dkk. (2023), Tika dkk. (2024), Munthe & Adlini (2024), Jumiatin dkk. (2026), Setiawan dkk. (2015), dan Hotimah & Muhtadi (2017).',
  },
  {
    id: 'oq-10',
    number: '10',
    question: 'Bagaimana hubungan BAB I, II, III, IV, dan V?',
    citation: 'Struktur Menyeluruh BAB I–V (hal. 1–67)',
    shortAnswer:
      'Kelima bab membentuk satu benang merah logis: BAB I merumuskan masalah & tujuan → BAB II membangun pijakan teori & celah riset → BAB III menetapkan rancangan R&D & analisis → BAB IV membuktikan kelayakan & efektivitas secara empiris → BAB V menyimpulkan jawaban rumusan masalah secara jujur bersama keterbatasan dan saran.',
    academicRationale:
      'Setiap keputusan di BAB III berakar pada teori di BAB II (misalnya 7 indikator C2 menjadi kisi-kisi 20 soal Tabel 3.4; prinsip Mayer & Alessi-Trollip menjadi butir angket Tabel 3.1–3.2). Kemudian hasil BAB IV menjawab langsung 2 rumusan masalah di BAB I, sementara 7 keterbatasan di subbab 4.4.3 menjadi dasar saran konkret di BAB V.',
    evidence:
      'Koherensi vertikal: 2 Rumusan Masalah (BAB I) ↔ 2 Instrumen & 2 Teknik Analisis (BAB III) ↔ 2 Subbab Pembahasan 4.4.1 & 4.4.2 (BAB IV) ↔ 2 Butir Kesimpulan 5.1 (BAB V).',
  },
];

export interface LogicFlowStep {
  id: string;
  order: string;
  label: string;
  chapterRef: string;
  summary: string;
  keyFacts: string[];
  connectionToNext: string;
}

export const RESEARCH_LOGIC_FLOW: LogicFlowStep[] = [
  {
    id: 'flow-1',
    order: '01',
    label: 'Masalah Pembelajaran',
    chapterRef: 'BAB I hal. 1–3',
    summary:
      'Proses sistem ekskresi bersifat mikroskopis dan abstrak; pembelajaran di SMPN 25 Malang masih didominasi buku teks, gambar statis, dan video sehingga siswa hanya hafal istilah tetapi lemah memahami proses.',
    keyFacts: [
      'PISA 2022: hanya ~34% siswa Indonesia capai Level 2 sains (OECD 76%).',
      'Miskonsepsi tinggi: 31% (Baharuddin & Maturahmah, 2025) dan 21,14% (Dahlina dkk., 2019).',
      'Dua laboratorium komputer SMPN 25 Malang belum dimanfaatkan optimal untuk simulasi IPA.',
    ],
    connectionToNext:
      'Kesenjangan antara tuntutan CP IPA Fase D dan kondisi faktual melahirkan kebutuhan media interaktif yang mampu memvisualisasikan proses mikroskopis.',
  },
  {
    id: 'flow-2',
    order: '02',
    label: 'Kebutuhan Media',
    chapterRef: 'BAB I hal. 3–4, 6–8',
    summary:
      'Diperlukan media digital berbasis laboratorium komputer yang berjalan luring tanpa instalasi, memadukan keempat organ ekskresi, dan melatih penalaran hipotetis-deduktif siswa usia 13–14 tahun.',
    keyFacts: [
      'Satu berkas HTML5 luring (offline), zero-scroll pada 1280×720 hingga 1920×1080.',
      'Menjawab 5 celah riset terdahulu (mencakup 4 organ, manipulasi variabel real-time, POE terkunci, kuis 7 indikator C2).',
      'Memanfaatkan fasilitas lab komputer SMPN 25 Malang yang sudah ada.',
    ],
    connectionToNext:
      'Kebutuhan ini harus ditopang teori belajar dan desain multimedia yang teruji agar tidak sekadar menjadi animasi tontonan.',
  },
  {
    id: 'flow-3',
    order: '03',
    label: 'Landasan Teori',
    chapterRef: 'BAB II hal. 10–23',
    summary:
      'Desain METABODY ditopang oleh R&D Alessi & Trollip (2001), strategi POE (White & Gunstone, 1992), Teori Piaget (1964), CTML Mayer (2021), unsur game Prensky (2001) & Garris dkk. (2002), serta 7 indikator C2 Anderson & Krathwohl (2001).',
    keyFacts: [
      'Piaget: konflik kognitif (disequilibrium) saat prediksi berbeda dari fakta simulasi → ekuilibrasi.',
      'Mayer: 3 asumsi (dual channels, limited capacity, active processing) → 7 prinsip desain pada antarmuka.',
      'Meta-analisis pendukung: D’Angelo dkk. (2014), Clark dkk. (2016), Sitzmann (2011), Wouters dkk. (2013).',
    ],
    connectionToNext:
      'Landasan teoretis diterjemahkan ke dalam spesifikasi teknis dan tahapan sistematis pengembangan produk.',
  },
  {
    id: 'flow-4',
    order: '04',
    label: 'Pengembangan METABODY',
    chapterRef: 'BAB III hal. 24–28; BAB IV hal. 40–51',
    summary:
      'Diproduksi mengikuti 3 tahap Alessi & Trollip (Planning → Design → Development) dengan 3 atribut (Standards, Ongoing Evaluation, Project Management) menghasilkan 4 stasiun organ dalam HTML5 + SVG + Web Audio API.',
    keyFacts: [
      '4 Stasiun: Nephron Core (Ginjal), Dermis Shield (Kulit), Alveoli Airway (Paru-paru), Hepar Lab (Hati).',
      '4 Tab Terkunci: Prediksi → Eksplorasi (3 misi) → Penjelasan (prediksi vs fakta) → Kuis (5 soal C2).',
      'Dilengkapi Info Organ (anatomi & gangguan), CP/TP & 7 Indikator C2, Petunjuk, Profil, dan penyimpanan progres.',
    ],
    connectionToNext:
      'Sebelum digunakan oleh peserta didik, prototipe fungsional harus diuji kelayakannya oleh para ahli (Uji Alpha).',
  },
  {
    id: 'flow-5',
    order: '05',
    label: 'Validasi Ahli (Uji Alpha)',
    chapterRef: 'BAB III hal. 28–33; BAB IV hal. 52–57',
    summary:
      'Evaluasi kelayakan oleh 1 ahli materi (18 butir, adaptasi Alessi & Trollip) dan 1 ahli media (27 butir, adaptasi Wahono & Leacock-Nesbit) menggunakan skala Likert 1–5.',
    keyFacts: [
      'Ahli Materi (Endang Setyawati, S.Pd., M.M.): 95,56% (Mean 4,78 — Sangat Layak) dengan revisi penambahan 5 reseptor saraf kulit.',
      'Ahli Media (Eka Pramono Adi, S.IP., M.Si.): 98,52% (Mean 4,93 — Sangat Layak) tanpa revisi.',
      'Revisi produk dilaksanakan sebelum memasuki tahap uji lapangan (uji beta).',
    ],
    connectionToNext:
      'Kelayakan ahli hanya menjamin kualitas isi & desain, belum membuktikan efektivitas terhadap pemahaman konsep siswa — sehingga wajib dilanjutkan ke Uji Beta.',
  },
  {
    id: 'flow-6',
    order: '06',
    label: 'Uji Beta',
    chapterRef: 'BAB III hal. 29, 34–37; BAB IV hal. 57–58',
    summary:
      'Uji coba terbatas pada 27 peserta didik kelas VIII-C SMP Negeri 25 Malang pada Rabu, 2 Desember 2026 dalam satu pertemuan (3 × 40 menit) menggunakan desain One-Group Pretest-Posttest (O₁ X O₂).',
    keyFacts: [
      'Instrumen: 20 soal pilihan ganda berindikator 7 aspek C2 (berbeda dari 20 soal kuis internal media).',
      'Alur: Pretest → Penggunaan METABODY (4 stasiun) → Posttest di laboratorium komputer.',
      'Rata-rata meningkat dari 81,11 (SD 9,02) ke 90,00 (SD 8,99); ketuntasan KKM 75 naik dari 85,19% ke 96,30%.',
    ],
    connectionToNext:
      'Skor mentah 27 siswa dianalisis menggunakan SPSS untuk menguji signifikansi perbedaan, besaran efek, dan kategori peningkatan.',
  },
  {
    id: 'flow-7',
    order: '07',
    label: 'Analisis Data',
    chapterRef: 'BAB III hal. 38–39; BAB IV hal. 58–61',
    summary:
      'Tiga siswa dengan pretest 100 dikeluarkan dari uji statistik (ceiling effect, penyebut N-Gain = 0), sehingga n = 24 dianalisis lewat Shapiro-Wilk, Wilcoxon Signed Rank Test, Effect Size r, dan N-Gain.',
    keyFacts: [
      'Shapiro-Wilk (n=24): pretest p = 0,031 & posttest p = 0,019 (< 0,05 → tidak normal).',
      'Wilcoxon (n=24): Z = −4,247, p < 0,001 (signifikan); Effect size r = 0,61 (Besar, N = 48 observasi).',
      'N-Gain individual (n=24) = 0,52 (Sedang: 8 tinggi, 10 sedang, 6 rendah); N-Gain rata-rata kelas Hake = 0,47 (Sedang).',
    ],
    connectionToNext:
      'Kedua kriteria efektivitas (p < 0,05 dan N-Gain ≥ 0,3) terpenuhi, menjadi dasar perumusan kesimpulan beserta keterbatasan penelitian.',
  },
  {
    id: 'flow-8',
    order: '08',
    label: 'Kesimpulan & Refleksi',
    chapterRef: 'BAB IV hal. 64–65; BAB V hal. 66–67',
    summary:
      'METABODY dinyatakan sangat layak (95,56% & 98,52%) dan efektif meningkatkan pemahaman konsep (kategori sedang), dengan pemaknaan kritis terhadap 7 keterbatasan desain penelitian.',
    keyFacts: [
      'Menjawab tegas 2 rumusan masalah tanpa klaim berlebihan.',
      'Mengakui 7 keterbatasan (tanpa kelompok kontrol, testing effect, 1 pertemuan, tanpa uji butir empiris, 1 validator/bidang, 27 siswa 1 kelas, efek plafon pretest 81,11).',
      'Memberi saran operasional bagi guru (pendampingan & multi-sesi), siswa, dan peneliti selanjutnya (kelompok kontrol).',
    ],
    connectionToNext:
      'Seluruh siklus penelitian kini siap dipertanggungjawabkan secara transparan di hadapan dewan penguji.',
  },
];

// Data mentah 27 peserta didik kelas VIII-C SMP Negeri 25 Malang (Tabel 4.7, BAB IV hal. 57–58)
export const BETA_STUDENTS_DATA: StudentScoreRow[] = [
  { no: 1, code: 'ADDM', kkm: 75, pretest: 80, posttest: 95 },
  { no: 2, code: 'ACA', kkm: 75, pretest: 75, posttest: 80 },
  { no: 3, code: 'AQ', kkm: 75, pretest: 85, posttest: 100 },
  { no: 4, code: 'AKNK', kkm: 75, pretest: 70, posttest: 75 },
  { no: 5, code: 'APA', kkm: 75, pretest: 100, posttest: 100 },
  { no: 6, code: 'AAPH', kkm: 75, pretest: 80, posttest: 90 },
  { no: 7, code: 'AKS', kkm: 75, pretest: 75, posttest: 85 },
  { no: 8, code: 'DFR', kkm: 75, pretest: 80, posttest: 95 },
  { no: 9, code: 'DA', kkm: 75, pretest: 70, posttest: 75 },
  { no: 10, code: 'EAP', kkm: 75, pretest: 90, posttest: 95 },
  { no: 11, code: 'IAAA', kkm: 75, pretest: 80, posttest: 95 },
  { no: 12, code: 'JN', kkm: 75, pretest: 75, posttest: 80 },
  { no: 13, code: 'KA1', kkm: 75, pretest: 100, posttest: 100 },
  { no: 14, code: 'KLTA', kkm: 75, pretest: 80, posttest: 90 },
  { no: 15, code: 'KA2', kkm: 75, pretest: 75, posttest: 90 },
  { no: 16, code: 'LKPK', kkm: 75, pretest: 90, posttest: 95 },
  { no: 17, code: 'MAG', kkm: 75, pretest: 70, posttest: 70 },
  { no: 18, code: 'MMAA', kkm: 75, pretest: 85, posttest: 90 },
  { no: 19, code: 'MIAK', kkm: 75, pretest: 75, posttest: 95 },
  { no: 20, code: 'MSM', kkm: 75, pretest: 100, posttest: 100 },
  { no: 21, code: 'MVA', kkm: 75, pretest: 80, posttest: 90 },
  { no: 22, code: 'MAA', kkm: 75, pretest: 75, posttest: 85 },
  { no: 23, code: 'NAH', kkm: 75, pretest: 85, posttest: 100 },
  { no: 24, code: 'NZA', kkm: 75, pretest: 70, posttest: 75 },
  { no: 25, code: 'RES', kkm: 75, pretest: 80, posttest: 95 },
  { no: 26, code: 'SBNA', kkm: 75, pretest: 75, posttest: 90 },
  { no: 27, code: 'ZAC', kkm: 75, pretest: 90, posttest: 100 },
];

export const VALIDATION_RESULTS = {
  material: {
    validator: 'Endang Setyawati, S.Pd., M.M.',
    role: 'Guru IPA SMP Negeri 25 Malang',
    dateText: '1 Desember 2026',
    totalItems: 18,
    overallMean: 4.78,
    overallPercent: 95.56,
    category: 'Sangat Layak',
    conclusion: 'Layak digunakan dengan revisi sesuai saran',
    aspects: [
      { name: 'Kelayakan Isi', items: 7, mean: 4.57, percent: 91.43, category: 'Sangat Layak' },
      { name: 'Kelayakan Penyajian', items: 7, mean: 4.86, percent: 97.14, category: 'Sangat Layak' },
      { name: 'Kelayakan Bahasa', items: 4, mean: 5.0, percent: 100.0, category: 'Sangat Layak' },
    ],
    score4Notes:
      'Tiga butir aspek isi memperoleh skor 4 (konsep pengeluaran keringat & termoregulasi kulit, difusi gas alveolus, serta hubungan sebab-akibat variabel simulasi & respons organ) dan satu butir aspek penyajian memperoleh skor 4 (ketepatan soal kuis mengukur 7 indikator C2).',
    revision:
      'Penambahan lima reseptor saraf pada penampang kulit stasiun Dermis Shield: saraf sentuhan (S1), tekanan (S2), getaran (S3), suhu (S4), dan nyeri (S5) (Tabel 4.6, BAB IV hal. 56).',
  },
  media: {
    validator: 'Eka Pramono Adi, S.IP., M.Si.',
    role: 'Dosen Departemen Teknologi Pendidikan UM',
    dateText: '1 Desember 2026 (naskah BAB IV hal. 54) / 2 Desember 2026 (tanda tangan Lampiran 5 hal. 80)',
    totalItems: 27,
    overallMean: 4.93,
    overallPercent: 98.52,
    category: 'Sangat Layak',
    conclusion: 'Layak digunakan tanpa revisi',
    aspects: [
      { name: 'Rekayasa Perangkat Lunak', items: 9, mean: 4.78, percent: 95.56, category: 'Sangat Layak' },
      { name: 'Desain Pembelajaran', items: 11, mean: 5.0, percent: 100.0, category: 'Sangat Layak' },
      { name: 'Komunikasi Visual', items: 7, mean: 5.0, percent: 100.0, category: 'Sangat Layak' },
    ],
    score4Notes:
      'Pada Lampiran 5 (hal. 79), dua butir aspek Rekayasa Perangkat Lunak mendapat skor 4, yaitu Maintainable (media mudah dipelihara dan diperbarui) serta Pemaketan (media terpadu dalam satu berkas dan mudah dijalankan secara luring).',
    revision:
      'Tidak dilakukan revisi berdasarkan saran ahli media ("Secara umum bagus. Media dinyatakan layak digunakan tanpa revisi.").',
  },
};

export interface ManuscriptInconsistency {
  id: string;
  severity: 'Penting untuk Sidang' | 'Perlu Klarifikasi Redaksional';
  title: string;
  locations: string;
  finding: string;
  howToAddress: string;
}

/**
 * Audit jujur inkonsistensi nyata yang ditemukan langsung dalam PDF 93 halaman
 * (Memenuhi syarat 2.9: tampilkan sebagai catatan klarifikasi, bukan diperbaiki diam-diam)
 */
export const MANUSCRIPT_INCONSISTENCIES: ManuscriptInconsistency[] = [
  {
    id: 'inc-1',
    severity: 'Penting untuk Sidang',
    title: 'Saran kedua Ahli Materi di Lampiran 4 tidak tercantum pada Tabel 4.2 & 4.6',
    locations: 'BAB IV hal. 54 & 56 vs Lampiran 4 hal. 77',
    finding:
      'Pada lembar asli Lampiran 4 (hal. 77), validator materi menuliskan dua poin saran: (1) penambahan 5 macam saraf pada organ kulit, dan (2) "Proses difusi O₂ di alveolus diperjelas". Namun pada Tabel 4.2 (hal. 54), Tabel 4.6 (hal. 56), dan BAB V (hal. 66), hanya poin penambahan 5 saraf kulit yang dituliskan dan didokumentasikan revisinya.',
    howToAddress:
      'Siapkan klarifikasi jujur saat sidang: jelaskan bahwa poin penambahan 5 saraf kulit telah direvisi secara visual (Gambar 4.32), dan bila revisi kejelasan difusi O₂ juga dilakukan atau perlu disinkronkan pada tabel naskah, nyatakan kesiapan menyelaraskan Tabel 4.2 dan 4.6 pascasidang.',
  },
  {
    id: 'inc-2',
    severity: 'Penting untuk Sidang',
    title: 'Perbedaan tanggal validasi Ahli Media antara narasi BAB IV dan Lampiran 5',
    locations: 'BAB IV subbab 4.2.2 hal. 54 vs Lampiran 5 hal. 80',
    finding:
      'Narasi BAB IV hal. 54 menyatakan validasi ahli media dilakukan pada 1 Desember 2026, sedangkan pada kolom tanda tangan validator di Lampiran 5 hal. 80 tertulis tanggal 2-12-2026 (tanggal yang sama dengan pelaksanaan uji beta).',
    howToAddress:
      'Jelaskan kronologi aktual secara transparan: evaluasi substansial/konsultasi selesai sebelum uji beta (dan hasilnya layak tanpa revisi), sementara penandatanganan administratif lembar validasi bertanggal 2 Desember 2026, serta pastikan tanggal di BAB IV diselaraskan saat revisi naskah.',
  },
  {
    id: 'inc-3',
    severity: 'Penting untuk Sidang',
    title: 'Frasa "tanpa melibatkan guru sebagai validator praktisi" vs profil Ahli Materi',
    locations: 'BAB IV subbab 4.4.3 hal. 65 vs subbab 4.2.1 hal. 52',
    finding:
      'Keterbatasan kelima menyatakan kelayakan dinilai oleh satu ahli materi dan satu ahli media "tanpa melibatkan guru sebagai validator praktisi", padahal ahli materi (Ibu Endang Setyawati, S.Pd., M.M.) adalah guru IPA SMP Negeri 25 Malang sendiri.',
    howToAddress:
      'Klarifikasikan bahwa Ibu Endang bertindak khusus dalam kapasitas validasi materi (18 butir isi, penyajian, bahasa) dan belum ada instrumen uji kepraktisan guru yang terpisah maupun validator ahli materi dari unsur akademisi/dosen IPA.',
  },
  {
    id: 'inc-4',
    severity: 'Perlu Klarifikasi Redaksional',
    title: 'Salah ketik "KELAS VII SMP" pada Surat Permohonan Izin Penelitian',
    locations: 'Lampiran 1 hal. 72 vs Judul & Lampiran 2–3 hal. 73–74',
    finding:
      'Surat izin penelitian No. 04.9.10/UN.32.11/KM/2026 mencantumkan judul "...PESERTA DIDIK KELAS VII SMP", sedangkan penelitian sebenarnya dilaksanakan pada Kelas VIII SMP (VIII-C).',
    howToAddress:
      'Akui sebagai kesalahan pengetikan administratif pada surat permohonan izin awal; tegaskan bahwa seluruh pelaksanaan uji beta, instrumen, dan surat validator (Lampiran 2–3) konsisten pada kelas VIII SMP.',
  },
  {
    id: 'inc-5',
    severity: 'Perlu Klarifikasi Redaksional',
    title: 'Penomoran Lampiran melompat dari Lampiran 5 ke Lampiran 7',
    locations: 'Lampiran 5 hal. 78–80 → Lampiran 7 hal. 81–82',
    finding:
      'Tidak terdapat Lampiran 6 di dalam naskah PDF; setelah Lampiran 5 (Hasil Validasi Ahli Media) langsung menuju Lampiran 7 (Dokumentasi Kegiatan). Selain itu, halaman Daftar Isi (hal. 10 PDF) masih kosong.',
    howToAddress:
      'Perbaiki penomoran lampiran dan lengkapi Daftar Isi, Daftar Tabel, serta Daftar Gambar sebelum jilid final.',
  },
  {
    id: 'inc-6',
    severity: 'Perlu Klarifikasi Redaksional',
    title: 'Gambar 4.2 ("Tampilan Lab Hub") masih tertutup jendela Pengisian Identitas',
    locations: 'BAB IV hal. 50–51 (Gambar 4.1 vs Gambar 4.2)',
    finding:
      'Tangkapan layar pada Gambar 4.2 identik dengan Gambar 4.1 (masih menampilkan pop-up Selamat Datang / pengisian nama), sehingga tampilan Lab Hub polos baru terlihat penuh pada Gambar 4.28 (hal. 62).',
    howToAddress:
      'Ganti tangkapan layar Gambar 4.2 dengan tampilan Lab Hub bersih tanpa jendela modal identitas pada revisi final naskah.',
  },
  {
    id: 'inc-7',
    severity: 'Perlu Klarifikasi Redaksional',
    title: 'Label "ALUR SIMULASI (ALESSI & TROLLIP, 2001)" pada tangkapan layar Gambar 4.5',
    locations: 'BAB IV hal. 52 (Gambar 4.5) vs BAB II hal. 15',
    finding:
      'Di dalam antarmuka METABODY (Gambar 4.5), deretan tab "Prediksi → Eksplorasi → Penjelasan → Kuis C2" diberi judul "ALUR SIMULASI (ALESSI & TROLLIP, 2001)". Secara teoretis pada BAB II hal. 15, strategi Prediksi–Eksplorasi–Penjelasan (POE) berasal dari White & Gunstone (1992), sedangkan Alessi & Trollip (2001) adalah model pengembangannya.',
    howToAddress:
      'Jika penguji jeli melihat tangkapan layar tersebut, jelaskan secara tepat pembedaan sumber teori: Alessi & Trollip (2001) menjadi acuan pengembangan simulasi & struktur instruksional multimedia, sedangkan alur spesifik Prediksi–Eksplorasi–Penjelasan (POE) diadaptasi dari White & Gunstone (1992).',
  },
  {
    id: 'inc-8',
    severity: 'Perlu Klarifikasi Redaksional',
    title: 'Perbedaan istilah jenis produk & label skala 3 antara naskah dan lembar validasi',
    locations: 'BAB III hal. 30 vs Lampiran 4–5 hal. 75–79',
    finding:
      'Di BAB I–V produk disebut "Game Simulasi", namun di kop Lembar Validasi (Lampiran 4 & 5) tertulis "Multimedia Simulasi / Multimedia Pembelajaran Simulasi". Demikian pula label skala Likert 3 di BAB III hal. 30 adalah "cukup", sementara di lembar validasi tertulis "Netral".',
    howToAddress:
      'Jelaskan bahwa penajaman terminologi menjadi "game simulasi" dilakukan selaras penyempurnaan landasan teori (memadukan simulasi + 6 unsur game Prensky), dan skala 1–5 tetap konsisten secara numerik (persentase = Σx/Σxi × 100%).',
  },
];

// BAB I Structured Learning Content
export const BAB1_CONTENT = {
  citation: 'BAB I: Pendahuluan (Hal. 1–9)',
  learningObjectives: [
    'Menjelaskan alur sebab-akibat mengapa penelitian ini penting dilakukan (kondisi ideal → aktual → kesenjangan → solusi → urgensi).',
    'Memetakan keselarasan antara identifikasi masalah, 2 rumusan masalah, dan 2 tujuan pengembangan.',
    'Menjabarkan 10 spesifikasi teknis dan pedagogis game simulasi METABODY beserta 4 definisi operasionalnya.',
  ],
  whyNeededStructure: [
    {
      step: '1. Kondisi Ideal',
      citation: 'BAB I hal. 1–2',
      content:
        'Pembelajaran IPA SMP Fase D (Keputusan Kepala BSKAP No. 046/H/KR/2025) menuntut peserta didik memahami konsep, menjelaskan fenomena, dan menganalisis keterkaitan struktur, fungsi, proses, serta gangguan sistem organ (dimensi C2 Anderson & Krathwohl, 2001). Secara kognitif, usia 13–14 tahun mulai mampu bernalar hipotetis-deduktif dengan dukungan visual konkret. SMPN 25 Malang juga memiliki 2 laboratorium komputer berinternet.',
    },
    {
      step: '2. Kondisi Aktual',
      citation: 'BAB I hal. 1–3',
      content:
        'PISA 2022 mencatat hanya ~34% siswa Indonesia mencapai Level 2 sains (OECD 76%). Literatur melaporkan miskonsepsi sistem ekskresi sebesar 31% (Baharuddin & Maturahmah, 2025) dan 21,14% (Dahlina dkk., 2019). Studi pendahuluan di SMPN 25 Malang menunjukkan pembelajaran masih didominasi buku teks, gambar statis, dan video; siswa hanya hafal nama organ/zat sisa tetapi kesulitan menjelaskan proses; lab komputer belum dimanfaatkan optimal.',
    },
    {
      step: '3. Kesenjangan (Gap)',
      citation: 'BAB I hal. 3–4',
      content:
        'Terjadi jurang antara sifat materi sistem ekskresi (mikroskopis, berlangsung di dalam tubuh, berbasis proses sebab-akibat) dengan media statis/satu arah yang digunakan. Di sisi riset terdahulu, belum ada media yang menggabungkan 4 organ ekskresi, manipulasi variabel real-time, alur POE terkunci bertahap bernuansa game, dan kuis terpetakan pada 7 indikator C2.',
    },
    {
      step: '4. Solusi yang Ditawarkan',
      citation: 'BAB I hal. 3–4, 6–8',
      content:
        'Pengembangan METABODY (Game Simulasi Sistem Ekskresi Manusia) berbasis 1 berkas HTML5 luring dengan 4 stasiun organ (Nephron Core, Dermis Shield, Alveoli Airway, Hepar Lab), alur Prediksi → Eksplorasi → Penjelasan → Kuis yang dikunci bertahap, misi pengamatan, skor, dan badge.',
    },
    {
      step: '5. Urgensi Penelitian',
      citation: 'BAB I hal. 4',
      content:
        'Tinggi — karena secara bersamaan menjawab tuntutan Kurikulum Merdeka Fase D, meminimalkan miskonsepsi proses abstrak, sesuai tahap transisi kognitif siswa kelas VIII, dan mengoptimalkan fasilitas laboratorium komputer yang sudah tersedia tanpa biaya instalasi tambahan.',
    },
  ],
  rumusanDanTujuan: [
    {
      no: '1',
      rumusan:
        'Bagaimana kelayakan game simulasi METABODY pada materi sistem ekskresi manusia untuk peserta didik kelas VIII SMP Negeri 25 Malang berdasarkan penilaian ahli materi dan ahli media?',
      tujuan:
        'Menghasilkan game simulasi METABODY pada materi sistem ekskresi manusia yang layak digunakan oleh peserta didik kelas VIII SMP Negeri 25 Malang berdasarkan penilaian ahli materi dan ahli media.',
      alasan:
        'Dalam penelitian R&D, kualitas isi dan rekayasa media harus dijamin valid sebelum diujikan ke peserta didik (menjawab aspek kelayakan / uji alpha).',
    },
    {
      no: '2',
      rumusan:
        'Bagaimana efektivitas game simulasi METABODY dalam meningkatkan pemahaman konsep sistem ekskresi manusia pada peserta didik kelas VIII SMP Negeri 25 Malang?',
      tujuan:
        'Mengetahui efektivitas game simulasi METABODY dalam meningkatkan pemahaman konsep sistem ekskresi manusia pada peserta didik kelas VIII SMP Negeri 25 Malang.',
      alasan:
        'Media yang layak menurut ahli belum otomatis efektif meningkatkan pemahaman konsep; diperlukan pembuktian empiris melalui pretest dan posttest (uji beta).',
    },
  ],
  manfaat: {
    teoretis:
      'Memperkaya kajian ilmiah bidang Teknologi Pendidikan, khususnya kawasan pengembangan game simulasi yang memadukan model Alessi & Trollip (2001), strategi POE, unsur permainan, dan pengukuran pemahaman konsep berdasarkan taksonomi Anderson & Krathwohl (2001).',
    praktis: [
      { target: 'Peserta Didik', desc: 'Mengamati proses ekskresi tak kasatmata, menguji dugaan lewat manipulasi variabel, dan memperoleh umpan balik langsung untuk pemahaman utuh.' },
      { target: 'Pendidik (Guru IPA)', desc: 'Alternatif media game interaktif sekaligus sarana mendiagnosis prediksi dan pemahaman awal peserta didik.' },
      { target: 'Sekolah', desc: 'Mengoptimalkan pemanfaatan 2 laboratorium komputer secara luring (offline) tanpa instalasi tambahan.' },
      { target: 'Peneliti Selanjutnya', desc: 'Rujukan pengembangan game simulasi pada materi sistem organ lain atau mata pelajaran berbeda.' },
    ],
  },
  spesifikasiProduk: [
    'Game simulasi bernama METABODY untuk IPA kelas VIII SMP Fase D materi sistem ekskresi manusia.',
    'Satu berkas HTML5 berbasis web, berjalan luring (offline) di browser tanpa instalasi dan tanpa koneksi internet.',
    'Layar penuh menyerupai HUD laboratorium, gaya visual paper cut-out (biru kobalt, merah, kuning), zero-scroll, optimal di 1280×720 hingga 1920×1080 piksel.',
    'Empat stasiun organ: Nephron Core (Ginjal), Dermis Shield (Kulit), Alveoli Airway (Paru-paru), dan Hepar Lab (Hati).',
    'Empat tab berurutan terkunci per stasiun: Prediksi → Eksplorasi (manipulasi variabel, hotspot, 3 misi otomatis) → Penjelasan (prediksi vs fakta & konsep inti) → Kuis (5 soal C2 berumpan balik).',
    'Game elements: misi pengamatan, penguncian tahap bertahap, skenario tantangan, skor, persentase penguasaan, badge capaian, dan progres tersimpan.',
    'Fitur pelengkap: Info Organ (anatomi & gangguan), halaman CP & Tujuan + 7 Indikator C2, Petunjuk Penggunaan, Profil Pengembang, pengaturan audio, reset progres, dan Student Tag identitas.',
    '20 soal kuis internal (5/stasiun) mencakup 7 indikator C2 dengan tiap indikator muncul minimal 2 kali.',
    'Dibangun murni dengan HTML5, CSS3, JavaScript tanpa framework/pustaka eksternal; ilustrasi SVG beranimasi; audio via Web Audio API; memperhatikan aksesibilitas (navigasi keyboard, kontras warna, reduced motion).',
    'Spesifikasi minimum perangkat: PC/Laptop Windows 10/11, macOS, atau Linux; prosesor dual-core; RAM 4 GB; layar ≥ 1280×720; Chrome/Edge/Firefox; tanpa internet.',
  ],
  definisiOperasional: [
    {
      term: 'Game Simulasi',
      citation: 'BAB I hal. 8',
      def: 'Permainan digital edukatif berbasis web bernama METABODY yang memodelkan proses ekskresi pada ginjal, kulit, paru-paru, dan hati secara visual serta memadukannya dengan unsur permainan (misi, aturan bertahap, tantangan, skor, badge, progres).',
    },
    {
      term: 'Sistem Ekskresi Manusia',
      citation: 'BAB I hal. 8',
      def: 'Materi IPA kelas VIII Fase D tentang struktur, fungsi, proses, dan gangguan pada organ pengeluaran zat sisa metabolisme (ginjal, kulit, paru-paru, hati) sesuai CP IPA Fase D dan buku teks IPA Kelas VIII Kurikulum Merdeka.',
    },
    {
      term: 'Pemahaman Konsep',
      citation: 'BAB I hal. 9',
      def: 'Kemampuan peserta didik mengonstruksi makna materi sistem ekskresi manusia pada dimensi proses kognitif memahami (C2) menurut Anderson & Krathwohl (2001) mencakup 7 indikator, diukur melalui tes pilihan ganda pretest dan posttest.',
    },
    {
      term: 'Peserta Didik Kelas VIII SMP',
      citation: 'BAB I hal. 9',
      def: 'Peserta didik Fase D berusia umumnya 13–14 tahun yang terdaftar aktif di kelas VIII-C SMP Negeri 25 Malang pada semester ganjil tahun ajaran 2026/2027 sebagai subjek uji coba produk.',
    },
  ],
};
