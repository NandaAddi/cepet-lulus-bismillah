import type { TopicArea } from '../types/thesis';
import type { ConceptRule } from '../utils/statistics';

export interface FlashcardItem {
  id: string;
  topic: TopicArea;
  citation: string;
  front: string;
  back: string;
  extraNote: string;
}

export interface McqItem {
  id: string;
  topic: TopicArea;
  difficulty: 'Dasar' | 'Menengah' | 'Analitis';
  citation: string;
  question: string;
  options: string[];
  correctIndex: number;
  optionExplanations: string[];
}

export interface FillBlankItem {
  id: string;
  topic: TopicArea;
  citation: string;
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  canonicalAnswer: string;
  hint: string;
  explanation: string;
}

export interface ExplainPromptItem {
  id: string;
  topic: TopicArea;
  citation: string;
  question: string;
  guidance: string;
  requiredConcepts: ConceptRule[];
  idealAnswer: string;
}

export interface CaseBasedItem {
  id: string;
  topic: TopicArea;
  citation: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 1',
    front: 'Berapa persentase siswa Indonesia yang mencapai kemahiran sains minimal Level 2 pada PISA 2022 dibandingkan rata-rata OECD?',
    back: 'Sekitar 34% peserta didik Indonesia, jauh di bawah rata-rata OECD sebesar 76% (OECD, 2023).',
    extraNote: 'Data makro ini membuka Latar Belakang untuk menunjukkan lemahnya pemahaman konsep sains.',
  },
  {
    id: 'fc-2',
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 2',
    front: 'Apa temuan miskonsepsi sistem ekskresi oleh Baharuddin & Maturahmah (2025) serta Dahlina dkk. (2019)?',
    back: 'Baharuddin & Maturahmah (2025): rata-rata miskonsepsi 31% (tertinggi pada organ & mekanisme kerjanya). Dahlina dkk. (2019): 21,14% miskonsepsi (terbanyak pada pengeluaran keringat & kesalahan terbanyak pada zat warna empedu).',
    extraNote: 'Temuan Dahlina dkk. menjadi dasar langsung desain stasiun Dermis Shield dan Hepar Lab.',
  },
  {
    id: 'fc-3',
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 2–3',
    front: 'Sebutkan tiga temuan studi pendahuluan di SMP Negeri 25 Malang!',
    back: '(1) Pembelajaran masih didominasi buku teks, gambar statis, dan video; (2) Siswa hafal nama organ/zat sisa tetapi kesulitan menjelaskan proses pembentukan urine dan peran hati, kulit, paru-paru; (3) Dua laboratorium komputer belum dimanfaatkan optimal untuk simulasi IPA.',
    extraNote: 'Menunjukkan masalah empiris lokal di lokasi penelitian.',
  },
  {
    id: 'fc-4',
    topic: 'BAB I — Pendahuluan',
    citation: 'BAB I hal. 5',
    front: 'Apa dua rumusan masalah dalam skripsi ini?',
    back: '(1) Bagaimana kelayakan game simulasi METABODY menurut ahli materi dan ahli media? (2) Bagaimana efektivitas METABODY dalam meningkatkan pemahaman konsep sistem ekskresi manusia kelas VIII SMPN 25 Malang?',
    extraNote: 'Koheren vertikal: 2 rumusan masalah ↔ 2 tujuan ↔ 2 analisis ↔ 2 butir kesimpulan.',
  },
  {
    id: 'fc-5',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 3; BAB II hal. 13–14',
    front: 'Sebutkan ukuran efek dari 4 meta-analisis utama yang dikutip untuk mendukung simulasi dan game digital!',
    back: 'D’Angelo dkk. (2014): simulasi g = 0,62 & dukungan instruksional tambahan g = 0,49; Clark dkk. (2016): game digital g = 0,33; Sitzmann (2011): deklaratif +11%, prosedural +14%, retensi +9%; Wouters dkk. (2013): serious game pembelajaran d = 0,29 & retensi d = 0,36.',
    extraNote: 'Sangat kuat untuk menjawab Penguji 1 mengenai pijakan empiris game simulasi.',
  },
  {
    id: 'fc-6',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 14–15',
    front: 'Sebutkan 6 unsur struktural game Prensky (2001) dan 3 unsur game yang sengaja ditiadakan di METABODY!',
    back: '6 unsur diterapkan: aturan, tujuan, hasil & umpan balik, konflik/tantangan, interaksi, representasi/cerita. 3 unsur ditiadakan: nyawa (lives), batas waktu (timer), dan kompetisi antarpemain.',
    extraNote: 'Peniadaan nyawa/timer/kompetisi menjaga fokus siswa pada pemahaman konsep.',
  },
  {
    id: 'fc-7',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 15–16',
    front: 'Bagaimana Teori Jean Piaget (1964) bekerja di dalam alur METABODY?',
    back: 'Prediksi yang keliru dibandingkan fakta simulasi memicu ketidakseimbangan kognitif (disequilibrium) → diselesaikan melalui Tab Penjelasan → terjadi akomodasi/ekuilibrasi membentuk skema baru. Manipulasi variabel melatih penalaran hipotetis-deduktif tahap operasional formal.',
    extraNote: 'BAB IV hal. 63 mencatat jujur bahwa proses ekuilibrasi tidak diukur secara langsung.',
  },
  {
    id: 'fc-8',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 16',
    front: 'Apa 3 asumsi CTML Richard Mayer (2021) dan prinsip desainnya di METABODY?',
    back: '3 asumsi: Dual Channels, Limited Capacity, Active Processing. Prinsip desain: Multimedia (SVG+teks), Signaling (hotspot berdenyut), Spatial Contiguity (label/tooltip dekat organ), Segmenting (4 stasiun × 4 tab), Koherensi (tanpa dekorasi & zero-scroll), Pre-training (Petunjuk & Info Organ), Personalisasi.',
    extraNote: 'Tercermin pada skor 100% aspek Komunikasi Visual oleh ahli media.',
  },
  {
    id: 'fc-9',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 17–18 (Tabel 2.1)',
    front: 'Sebutkan 7 indikator Pemahaman Konsep (C2) menurut Anderson & Krathwohl (2001)!',
    back: 'Menafsirkan (interpreting), Mencontohkan (exemplifying), Mengklasifikasikan (classifying), Merangkum (summarizing), Menyimpulkan (inferring), Membandingkan (comparing), dan Menjelaskan (explaining).',
    extraNote: 'Pada 20 soal tes (Tabel 3.4), 6 indikator pertama masing-masing 3 soal dan Menjelaskan 2 soal.',
  },
  {
    id: 'fc-10',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 24 (Gambar 3.1)',
    front: 'Sebutkan 3 tahap utama dan 3 atribut penyeluruh model Alessi & Trollip (2001)!',
    back: '3 Tahap: Planning, Design, Development. 3 Atribut: Standards, Ongoing Evaluation, Project Management.',
    extraNote: 'Bersifat iteratif: setiap tahap dapat kembali ke tahap sebelumnya berdasarkan hasil evaluasi.',
  },
  {
    id: 'fc-11',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 30–33 (Tabel 3.1 & 3.2)',
    front: 'Dari siapa instrumen validasi Ahli Materi dan Ahli Media diadaptasi, dan berapa jumlah butirnya?',
    back: 'Ahli Materi: 18 butir adaptasi Alessi & Trollip (2001) (Isi 7, Penyajian 7, Bahasa 4). Ahli Media: 27 butir adaptasi Wahono (2006) & Leacock & Nesbit (2007) (RPL 9, Desain Pembelajaran 11, Komunikasi Visual 7).',
    extraNote: 'Skala Likert 1–5 dengan kriteria Arikunto (2013): layak jika > 60%, sangat layak > 80%.',
  },
  {
    id: 'fc-12',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 29, 34, 39',
    front: 'Apa desain eksperimen uji beta, jumlah subjek, durasi, dan 2 kriteria efektivitas yang ditetapkan?',
    back: 'One-Group Pretest-Posttest (O₁ X O₂) pada 27 siswa VIII-C SMPN 25 Malang selama 1 pertemuan (3 × 40 menit). Efektif bila memenuhi 2 syarat: (1) p < 0,05 DAN (2) rata-rata N-Gain minimal sedang (g ≥ 0,3).',
    extraNote: 'Dilaksanakan Rabu, 2 Desember 2026 di laboratorium komputer SMPN 25 Malang.',
  },
  {
    id: 'fc-13',
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 52–56 (Tabel 4.1–4.6)',
    front: 'Berapa hasil validasi Ahli Materi & Ahli Media, serta apa revisi utamanya?',
    back: 'Ahli Materi (Endang Setyawati, S.Pd., M.M.): 95,56% (Mean 4,78 — Sangat Layak; Isi 91,43%, Penyajian 97,14%, Bahasa 100%). Revisi: tambah 5 reseptor saraf kulit (S1 sentuhan, S2 tekanan, S3 getaran, S4 suhu, S5 nyeri). Ahli Media (Eka Pramono Adi, S.IP., M.Si.): 98,52% (Mean 4,93 — Sangat Layak; RPL 95,56%, Desain 100%, Visual 100%) tanpa revisi.',
    extraNote: 'Perhatikan catatan Lampiran 4 hal. 77 tentang saran kedua "Proses difusi O₂ di alveolus diperjelas".',
  },
  {
    id: 'fc-14',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 58 (Tabel 4.8)',
    front: 'Berapa statistik deskriptif pretest dan posttest seluruh 27 peserta didik kelas VIII-C?',
    back: 'Pretest: Mean 81,11 (SD 9,02; min 70; max 100). Posttest: Mean 90,00 (SD 8,99; min 70; max 100). Kenaikan rata-rata +8,89 poin. Ketuntasan KKM 75 naik dari 23 siswa (85,19%) ke 26 siswa (96,30%).',
    extraNote: '23 naik, 4 tetap (3 sudah 100 dari awal, 1 tetap 70 yaitu MAG), 0 turun.',
  },
  {
    id: 'fc-15',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 58–60',
    front: 'Mengapa analisis normalitas, Wilcoxon, dan N-Gain menggunakan n = 24, bukan 27?',
    back: 'Karena 3 peserta didik (APA, KA1, MSM) memperoleh nilai pretest 100 (maksimal) sehingga tidak memiliki ruang peningkatan (efek plafon) dan membuat penyebut rumus N-Gain (100 − 100) bernilai nol.',
    extraNote: 'Selalu jelaskan bahwa N = 27 untuk statistik deskriptif dan n = 24 untuk analisis statistik inferensial & N-Gain.',
  },
  {
    id: 'fc-16',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 59–60',
    front: 'Apa hasil Shapiro-Wilk, Wilcoxon Signed Rank Test, dan Effect Size r?',
    back: 'Shapiro-Wilk (n=24): pretest p = 0,031 & posttest p = 0,019 (< 0,05 → tidak normal). Wilcoxon: Positive Ranks 23, Negative 0, Ties 1; Z = −4,247; p < 0,001 (signifikan). Effect size r = 4,247/√48 = 0,61 (Efek Besar, N = 48 observasi).',
    extraNote: 'Rumus r = |Z|/√N mengacu Fritz dkk. (2012) dengan N = jumlah seluruh observasi pretest + posttest.',
  },
  {
    id: 'fc-17',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 60–61 (Tabel 4.12)',
    front: 'Apa perbedaan N-Gain 0,52 dan N-Gain 0,47 dalam skripsi Anda?',
    back: '0,52 adalah rata-rata N-Gain individual dari 24 siswa (8 tinggi [33,33%], 10 sedang [41,67%], 6 rendah [25,00%]). 0,47 adalah N-Gain pembanding dari rata-rata kelas menggunakan rumus asli Hake (1998): (90,00 − 81,11)/(100 − 81,11). Keduanya kategori Sedang.',
    extraNote: 'Jangan pernah mencampurkan kedua angka ini saat presentasi sidang.',
  },
  {
    id: 'fc-18',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV subbab 4.4.3 hal. 64–65',
    front: 'Sebutkan seluruh 7 keterbatasan penelitian yang dijelaskan dalam skripsi!',
    back: '(1) Tanpa kelompok kontrol; (2) Potensi testing effect; (3) Hanya 1 pertemuan (3×40 menit); (4) Tes tanpa analisis butir empiris; (5) 1 validator/bidang & tanpa angket respons siswa; (6) Subjek 27 siswa 1 kelas 1 sekolah; (7) Pretest sudah tinggi (81,11) sehingga efek plafon.',
    extraNote: 'Kejujuran ilmiah atas 7 keterbatasan ini menjadi perisai utama saat menghadapi Penguji 3.',
  },
  {
    id: 'fc-19',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 18–19',
    front: 'Sebutkan 3 tahap pembentukan urine di nefron beserta hasilnya!',
    back: 'Filtrasi (glomerulus → urine primer; eritrosit & protein tertahan) → Reabsorpsi (tubulus → urine sekunder; glukosa diserap seluruhnya) → Augmentasi (tubulus distal → urine sesungguhnya; penambahan urea & ion).',
    extraNote: 'Volume & warna urine dipengaruhi asupan air, kadar garam/gula, dan hormon ADH.',
  },
  {
    id: 'fc-20',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 19; BAB IV hal. 46',
    front: 'Bandingkan respons kulit pada Dermis Shield saat suhu panas (>32°C) vs dingin (<22°C)!',
    back: 'Panas (>32°C): kapiler melebar (vasodilatasi), keringat aktif keluar & menguap membawa panas, rambut rebah. Dingin (<22°C): kapiler menyempit (vasokonstriksi), keringat berkurang/berhenti, otot penegak rambut berkontraksi (rambut berdiri).',
    extraNote: 'Keringat dari kelenjar sudorifera mengandung air, garam mineral, dan sedikit urea.',
  },
  {
    id: 'fc-21',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 19; BAB IV hal. 48',
    front: 'Bagaimana komposisi udara inspirasi dan ekspirasi pada stasiun Alveoli Airway?',
    back: 'Inspirasi: ±21% O₂ dan ±0,04% CO₂. Ekspirasi: ±16% O₂ dan ±4% CO₂. Kadar N₂ relatif tetap (~78%). Pertukaran gas berlangsung secara difusi.',
    extraNote: 'Polutan menempelkan jelaga yang menurunkan efisiensi difusi; laju napas 28 vs 16/menit meningkatkan CO₂ & uap air keluar.',
  },
  {
    id: 'fc-22',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 19–20; BAB IV hal. 49–50',
    front: 'Jelaskan 3 langkah berurutan (A–B–C) pada stasiun Hepar Lab!',
    back: 'A: Eritrosit tua → globin (sintesis protein) + heme. B: Heme → zat besi/Fe (sumsum tulang) + biliverdin → bilirubin (zat warna empedu ke usus). C: Amonia (NH₃) + CO₂ → urea → diangkut darah ke ginjal untuk dibuang bersama urine.',
    extraNote: 'Menunjukkan keterkaitan langsung antara hati dan ginjal.',
  },
];

export const MULTIPLE_CHOICE_BANK: McqItem[] = [
  {
    id: 'mcq-1',
    topic: 'BAB I — Pendahuluan',
    difficulty: 'Dasar',
    citation: 'BAB I hal. 1–2',
    question: 'Menurut data PISA 2022 (OECD, 2023) pada BAB I, berapa persentase peserta didik Indonesia yang mencapai kemahiran sains minimal Level 2?',
    options: ['21,14%', '31%', '34%', '76%'],
    correctIndex: 2,
    optionExplanations: [
      'Salah — 21,14% adalah persentase miskonsepsi pada Dahlina dkk. (2019).',
      'Salah — 31% adalah rata-rata miskonsepsi pada Baharuddin & Maturahmah (2025).',
      'Benar — Hanya sekitar 34% peserta didik Indonesia mencapai kemahiran sains minimal Level 2 (BAB I hal. 1).',
      'Salah — 76% adalah rata-rata negara OECD.',
    ],
  },
  {
    id: 'mcq-2',
    topic: 'BAB II — Landasan Teori',
    difficulty: 'Menengah',
    citation: 'BAB II hal. 13',
    question: 'Berdasarkan klasifikasi simulasi Alessi & Trollip (2001), termasuk kategori simulasi apakah METABODY?',
    options: [
      'Simulasi prosedural murni untuk melatih tindakan bedah.',
      'Simulasi tentang sesuatu (proses biologis iteratif dipercepat + unsur simulasi fisik manipulasi variabel).',
      'Simulasi situasional sosial untuk melatih kepemimpinan.',
      'Drill and practice untuk menghafal istilah biologi.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Simulasi prosedural mengajarkan cara melakukan suatu tindakan berurutan.',
      'Benar — BAB II hal. 13 mengklasifikasikan METABODY sebagai simulasi tentang sesuatu (proses biologis dipercepat dengan manipulasi variabel fisik).',
      'Salah — Simulasi situasional terkait sikap/peran sosial.',
      'Salah — Drill and practice tidak memodelkan proses sebab-akibat fenomena.',
    ],
  },
  {
    id: 'mcq-3',
    topic: 'BAB II — Landasan Teori',
    difficulty: 'Menengah',
    citation: 'BAB II hal. 15',
    question: 'Dalam siklus pembelajaran game menurut Garris dkk. (2002), bagian manakah pada METABODY yang berfungsi sebagai tahap refleksi (debriefing)?',
    options: [
      'Student Tag pada HUD',
      'Tab Prediksi',
      'Tab Penjelasan (perbandingan prediksi vs fakta simulasi dan konsep inti)',
      'Badge capaian kuis',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Salah — Student Tag hanya memuat identitas dan bilah progres.',
      'Salah — Tab Prediksi memunculkan konsepsi awal (Predict).',
      'Benar — BAB II hal. 15 menegaskan Tab Penjelasan berfungsi sebagai tahap refleksi (debriefing).',
      'Salah — Badge adalah unsur hasil dan umpan balik.',
    ],
  },
  {
    id: 'mcq-4',
    topic: 'BAB II — Landasan Teori',
    difficulty: 'Menengah',
    citation: 'BAB II hal. 16',
    question: 'Penempatan label dan tooltip tepat di dekat bagian organ pada penampang kulit menerapkan prinsip desain Mayer (2021) yang mana?',
    options: [
      'Kedekatan Ruang (Spatial Contiguity)',
      'Pelatihan Awal (Pre-training)',
      'Segmentasi (Segmenting)',
      'Koherensi (Coherence)',
    ],
    correctIndex: 0,
    optionExplanations: [
      'Benar — Spatial contiguity diwujudkan dengan menempatkan label dan tooltip tepat di dekat organ yang dijelaskan (BAB II hal. 16).',
      'Salah — Pre-training diwujudkan melalui halaman Petunjuk dan Info Organ.',
      'Salah — Segmenting diwujudkan melalui 4 stasiun dan 4 tab.',
      'Salah — Koherensi diwujudkan dengan meniadakan elemen dekoratif mengganggu & tanpa gulir.',
    ],
  },
  {
    id: 'mcq-5',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    difficulty: 'Dasar',
    citation: 'BAB III hal. 24',
    question: 'Manakah yang merupakan TIGA ATRIBUT penyeluruh pada model pengembangan Alessi & Trollip (2001)?',
    options: [
      'Planning, Design, Development',
      'Analysis, Design, Evaluation',
      'Standards, Ongoing Evaluation, Project Management',
      'Predict, Observe, Explain',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Salah — Ketiganya adalah 3 tahap utama, bukan 3 atribut.',
      'Salah — Itu bagian dari tahapan ADDIE.',
      'Benar — Standards, Ongoing Evaluation, dan Project Management menaungi seluruh tahap (Gambar 3.1 hal. 24).',
      'Salah — POE adalah strategi pembelajaran sains White & Gunstone (1992).',
    ],
  },
  {
    id: 'mcq-6',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    difficulty: 'Menengah',
    citation: 'BAB III hal. 34–35 (Tabel 3.4)',
    question: 'Pada kisi-kisi 20 soal pretest–posttest (Tabel 3.4), indikator C2 manakah yang memiliki 2 butir soal (bukan 3)?',
    options: ['Menafsirkan', 'Mengklasifikasikan', 'Membandingkan', 'Menjelaskan'],
    correctIndex: 3,
    optionExplanations: [
      'Salah — Menafsirkan berjumlah 3 butir (soal 3, 10, 13).',
      'Salah — Mengklasifikasikan berjumlah 3 butir (soal 2, 9, 18).',
      'Salah — Membandingkan berjumlah 3 butir (soal 7, 12, 16).',
      'Benar — Menjelaskan berjumlah 2 butir (soal 5 dan 11), melengkapi total 20 soal.',
    ],
  },
  {
    id: 'mcq-7',
    topic: 'BAB IV — Produk & Validasi',
    difficulty: 'Dasar',
    citation: 'BAB IV hal. 53–56',
    question: 'Aspek validasi Ahli Materi manakah yang memiliki persentase terendah (meski tetap Sangat Layak)?',
    options: [
      'Kelayakan Bahasa (100,00%)',
      'Kelayakan Penyajian (97,14%)',
      'Kelayakan Isi (91,43%)',
      'Rekayasa Perangkat Lunak (95,56%)',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Salah — Kelayakan Bahasa memperoleh 100,00%.',
      'Salah — Kelayakan Penyajian memperoleh 97,14%.',
      'Benar — Kelayakan Isi memperoleh 91,43% (Mean 4,57) karena 3 butir mendapat skor 4 dan disertai saran revisi kulit.',
      'Salah — Rekayasa Perangkat Lunak adalah aspek penilaian Ahli Media.',
    ],
  },
  {
    id: 'mcq-8',
    topic: 'BAB IV — Produk & Validasi',
    difficulty: 'Dasar',
    citation: 'BAB IV hal. 54, 56',
    question: 'Revisi produk apa yang didokumentasikan pada Tabel 4.6 berdasarkan saran Ahli Materi?',
    options: [
      'Penambahan timer dan papan peringkat antarsiswa.',
      'Penambahan 5 reseptor saraf pada penampang kulit: sentuhan, tekanan, getaran, suhu, dan nyeri.',
      'Konversi berkas HTML5 menjadi aplikasi mobile Android.',
      'Penghapusan stasiun Hepar Lab.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Timer dan kompetisi sengaja ditiadakan di METABODY.',
      'Benar — Lima reseptor saraf (S1–S5) ditambahkan pada penampang kulit Dermis Shield (Tabel 4.6 hal. 56).',
      'Salah — Produk tetap berupa 1 berkas HTML5 luring.',
      'Salah — Semua 4 organ dipertahankan.',
    ],
  },
  {
    id: 'mcq-9',
    topic: 'BAB IV — Analisis Statistik',
    difficulty: 'Analitis',
    citation: 'BAB IV hal. 59–60',
    question: 'Mengapa uji hipotesis penelitian ini menggunakan Wilcoxon Signed Rank Test, bukan Paired Sample t-Test?',
    options: [
      'Karena jumlah subjek lebih dari 50 orang.',
      'Karena terdapat dua kelompok independen.',
      'Karena uji Shapiro-Wilk menunjukkan data pretest (p = 0,031) dan posttest (p = 0,019) tidak berdistribusi normal (p < 0,05).',
      'Karena rata-rata posttest menurun.',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Salah — Subjek yang dianalisis berjumlah 24 (< 50).',
      'Salah — Ini satu kelompok berpasangan (pretest–posttest).',
      'Benar — Karena syarat normalitas paired sample t-test (p > 0,05) tidak terpenuhi, digunakan uji nonparametrik berpasangan Wilcoxon.',
      'Salah — Rata-rata justru naik dari 81,11 ke 90,00.',
    ],
  },
  {
    id: 'mcq-10',
    topic: 'BAB IV — Analisis Statistik',
    difficulty: 'Analitis',
    citation: 'BAB IV hal. 60–61',
    question: 'Apa interpretasi yang PALING TEPAT dari rata-rata N-Gain individual sebesar 0,52?',
    options: [
      'Nilai peserta didik naik sebesar 52 poin dari pretest ke posttest.',
      'Peserta didik rata-rata menutup 52% dari ruang peningkatan skor yang tersisa menuju 100 (kategori Sedang).',
      '52% peserta didik masuk kategori N-Gain tinggi.',
      'METABODY tidak efektif karena belum mencapai 0,70.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Kenaikan poin mentah adalah 8,89 poin, bukan 52 poin.',
      'Benar — N-Gain mengukur proporsi kenaikan aktual dibanding ruang kenaikan maksimum (100 − pretest); 0,52 termasuk Sedang (0,3 ≤ g < 0,7).',
      'Salah — Kategori tinggi berjumlah 8/24 = 33,33%.',
      'Salah — Syarat efektif adalah p < 0,05 dan N-Gain minimal sedang (g ≥ 0,3).',
    ],
  },
  {
    id: 'mcq-11',
    topic: 'BAB IV — Analisis Statistik',
    difficulty: 'Analitis',
    citation: 'BAB III hal. 39; BAB IV hal. 60',
    question: 'Pada rumus ukuran efek r = |Z| / √N = 4,247 / √48 = 0,61, angka N = 48 berasal dari mana?',
    options: [
      'Jumlah seluruh siswa di dua kelas VIII.',
      'Jumlah seluruh observasi pretest (24) dan posttest (24) dari 24 peserta didik (Fritz dkk., 2012).',
      'Jumlah soal kuis internal ditambah soal pretest–posttest.',
      'Total butir angket validasi ahli.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Hanya 1 kelas VIII-C (27 siswa).',
      'Benar — Sesuai Fritz dkk. (2012), N adalah jumlah seluruh observasi pretest + posttest (2 × 24 = 48).',
      'Salah — 20 + 20 = 40, bukan 48.',
      'Salah — 18 + 27 = 45, bukan 48.',
    ],
  },
  {
    id: 'mcq-12',
    topic: 'BAB IV — Analisis Statistik',
    difficulty: 'Analitis',
    citation: 'BAB IV hal. 60–61',
    question: 'Mengapa BAB IV hal. 61 mencantumkan dua nilai N-Gain sekaligus, yaitu 0,52 dan 0,47?',
    options: [
      '0,52 untuk ahli materi dan 0,47 untuk ahli media.',
      '0,52 adalah rata-rata N-Gain individual (n = 24), sedangkan 0,47 adalah N-Gain pembanding dari rata-rata kelas sesuai rumus asli Hake (1998).',
      '0,52 hasil sebelum revisi dan 0,47 sesudah revisi.',
      'Perbedaan pembulatan SPSS.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Ahli menggunakan persentase kelayakan, bukan N-Gain.',
      'Benar — 0,52 dihitung per individu lalu dirata-rata agar sebaran kategori terlihat; 0,47 = (90,00 − 81,11)/(100 − 81,11) adalah rumus asli Hake berbasis rata-rata kelas.',
      'Salah — Uji beta hanya 1 kali.',
      'Salah — Secara matematis rata-rata rasio memang berbeda dari rasio rata-rata.',
    ],
  },
  {
    id: 'mcq-13',
    topic: 'BAB V — Penutup & Keterbatasan',
    difficulty: 'Analitis',
    citation: 'BAB IV hal. 64–65; BAB V hal. 66',
    question: 'Pernyataan manakah yang paling tepat mengenai kekuatan bukti kausal dalam penelitian ini?',
    options: [
      'Karena p < 0,001 dan r = 0,61, peningkatan nilai 100% pasti hanya disebabkan METABODY.',
      'Meskipun perbedaan signifikan dengan efek besar, ketiadaan kelompok kontrol dan potensi testing effect membuat peningkatan belum dapat dipastikan sepenuhnya hanya karena METABODY.',
      'Hasil penelitian tidak sahih sama sekali.',
      'Desain one-group pretest-posttest bebas dari ancaman validitas internal.',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Salah — Signifikansi statistik tidak menghapus kelemahan desain tanpa kelompok pembanding.',
      'Benar — Sesuai sikap ilmiah jujur pada subbab 4.4.3 dan Kesimpulan BAB V hal. 66.',
      'Salah — Hasil tetap sahih bila dimaknai proporsional dalam batas uji beta.',
      'Salah — Justru rentan terhadap testing effect dan faktor luar.',
    ],
  },
  {
    id: 'mcq-14',
    topic: 'METABODY — Sistem Ekskresi',
    difficulty: 'Dasar',
    citation: 'BAB III Tabel 3.5 No. 5 (hal. 35)',
    question: '[Butir Tes No. 5 — Menjelaskan] Mengapa sel darah merah normalnya tidak ditemukan dalam urine?',
    options: [
      'Sel darah merah diserap kembali seluruhnya di lengkung Henle.',
      'Sel darah merah dirombak menjadi urea di tubulus distal.',
      'Sel darah merah dikeluarkan melalui keringat.',
      'Ukurannya terlalu besar untuk melewati dinding glomerulus sehingga tetap berada di dalam darah.',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Salah — Glukosa yang diserap kembali seluruhnya, bukan sel darah merah.',
      'Salah — Urea dibentuk di hati, bukan di tubulus distal.',
      'Salah — Keringat mengandung air, garam mineral, dan sedikit urea.',
      'Benar — Sel darah merah dan protein tertahan saat filtrasi di glomerulus karena ukurannya besar.',
    ],
  },
  {
    id: 'mcq-15',
    topic: 'METABODY — Sistem Ekskresi',
    difficulty: 'Menengah',
    citation: 'BAB III Tabel 3.5 No. 11 (hal. 36)',
    question: '[Butir Tes No. 11 — Menjelaskan] Mengapa tubuh terasa lebih sejuk setelah keringat menguap?',
    options: [
      'Keringat mengandung zat pendingin khusus.',
      'Keringat menutup pori-pori sehingga panas tertahan.',
      'Penguapan keringat menyerap panas dari permukaan tubuh.',
      'Keringat meningkatkan aliran darah ke organ dalam.',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Salah — Tidak ada zat pendingin khusus dalam keringat.',
      'Salah — Keringat justru melepaskan panas melalui pori-pori.',
      'Benar — Penguapan keringat membawa/menyerap panas dari permukaan kulit.',
      'Salah — Vasodilatasi mengalirkan darah ke permukaan kulit, bukan organ dalam.',
    ],
  },
  {
    id: 'mcq-16',
    topic: 'METABODY — Sistem Ekskresi',
    difficulty: 'Menengah',
    citation: 'BAB III Tabel 3.5 No. 19 (hal. 37)',
    question: '[Butir Tes No. 19 — Merangkum] Rangkuman perjalanan urea di dalam tubuh yang tepat adalah ...',
    options: [
      'Urea dibentuk di ginjal, lalu dibuang melalui paru-paru.',
      'Urea dibentuk di kulit, lalu disimpan di hati.',
      'Urea dibentuk di paru-paru, lalu dikeluarkan bersama empedu.',
      'Amonia diubah menjadi urea di hati, diangkut darah ke ginjal, lalu dibuang bersama urine.',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Salah — Ginjal membuang urea, bukan membentuknya.',
      'Salah — Kulit tidak membentuk urea.',
      'Salah — Empedu diproduksi hati.',
      'Benar — Sesuai Langkah C Hepar Lab yang memperlihatkan keterkaitan hati dan ginjal.',
    ],
  },
];

export const FILL_BLANK_BANK: FillBlankItem[] = [
  {
    id: 'fb-1',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB III hal. 24',
    sentenceBefore: 'Model pengembangan multimedia yang digunakan dalam penelitian ini adalah model ',
    sentenceAfter: ' (2001) dengan tahap Planning, Design, dan Development.',
    acceptedAnswers: ['alessi & trollip', 'alessi dan trollip', 'alessi trollip'],
    canonicalAnswer: 'Alessi & Trollip',
    hint: 'Dua nama tokoh tahun 2001 (A... & T...)',
    explanation: 'Model Alessi & Trollip (2001) dirancang khusus untuk multimedia pembelajaran termasuk simulasi dan game.',
  },
  {
    id: 'fb-2',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 15',
    sentenceBefore: 'Dukungan instruksional METABODY mengadopsi strategi ',
    sentenceAfter: ' dari White & Gunstone (1992).',
    acceptedAnswers: ['poe', 'predict-observe-explain', 'predict observe explain'],
    canonicalAnswer: 'Predict-Observe-Explain (POE)',
    hint: 'Singkatan 3 huruf: P-O-E',
    explanation: 'Strategi POE menuntut komitmen prediksi sebelum observasi agar muncul konflik kognitif.',
  },
  {
    id: 'fb-3',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 15',
    sentenceBefore: 'Menurut Piaget (1964), ketidaksesuaian antara prediksi dan fakta simulasi memicu ketidakseimbangan kognitif atau ',
    sentenceAfter: ' yang mendorong ekuilibrasi.',
    acceptedAnswers: ['disequilibrium', 'disekuilibrium'],
    canonicalAnswer: 'disequilibrium',
    hint: 'Istilah Inggris untuk ketidakseimbangan kognitif',
    explanation: 'Disequilibrium memicu akomodasi skema lama menuju pemahaman baru.',
  },
  {
    id: 'fb-4',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 16',
    sentenceBefore: 'Penempatan label dan tooltip dekat bagian organ menerapkan prinsip Mayer (2021) yaitu ',
    sentenceAfter: ' (kedekatan ruang).',
    acceptedAnswers: ['spatial contiguity', 'kedekatan ruang'],
    canonicalAnswer: 'spatial contiguity',
    hint: 'S... C...',
    explanation: 'Spatial contiguity menekan beban pencarian visual pada saluran terbatas.',
  },
  {
    id: 'fb-5',
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV hal. 56',
    sentenceBefore: 'Revisi ahli materi menambahkan 5 reseptor saraf kulit: sentuhan, tekanan, getaran, suhu, dan ',
    sentenceAfter: '.',
    acceptedAnswers: ['nyeri'],
    canonicalAnswer: 'nyeri',
    hint: 'Reseptor S5 terkait rasa sakit',
    explanation: 'Kelima reseptor: sentuhan (S1), tekanan (S2), getaran (S3), suhu (S4), dan nyeri (S5).',
  },
  {
    id: 'fb-6',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 59',
    sentenceBefore: 'Uji normalitas yang dipilih karena jumlah subjek < 50 adalah uji ',
    sentenceAfter: ' (1965).',
    acceptedAnswers: ['shapiro-wilk', 'shapiro wilk'],
    canonicalAnswer: 'Shapiro-Wilk',
    hint: 'S...-W...',
    explanation: 'Shapiro-Wilk menghasilkan p = 0,031 (pretest) dan p = 0,019 (posttest), sehingga dipilih Wilcoxon.',
  },
  {
    id: 'fb-7',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 60',
    sentenceBefore: 'Ukuran efek uji Wilcoxon (r = 4,247 / √48) bernilai ',
    sentenceAfter: ' yang termasuk kategori efek besar.',
    acceptedAnswers: ['0,61', '0.61'],
    canonicalAnswer: '0,61',
    hint: 'Dua angka desimal (0,6...)',
    explanation: 'Berdasarkan Fritz dkk. (2012), r ≥ 0,50 termasuk kategori besar.',
  },
  {
    id: 'fb-8',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB IV hal. 61',
    sentenceBefore: 'N-Gain pembanding berdasarkan rata-rata kelas menggunakan rumus asli Hake (1998) menghasilkan nilai ',
    sentenceAfter: ' (kategori sedang).',
    acceptedAnswers: ['0,47', '0.47'],
    canonicalAnswer: '0,47',
    hint: '(90,00 − 81,11) / (100 − 81,11)',
    explanation: 'Berbeda dengan rata-rata N-Gain individual (0,52), rumus asli Hake berbasis rata-rata kelas menghasilkan 0,47.',
  },
  {
    id: 'fb-9',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 65',
    sentenceBefore: 'Skor pretest yang sudah tinggi (81,11) sehingga ruang peningkatan terbatas disebut ',
    sentenceAfter: ' (efek plafon).',
    acceptedAnswers: ['ceiling effect', 'efek plafon'],
    canonicalAnswer: 'ceiling effect',
    hint: 'C... E...',
    explanation: 'Ceiling effect juga menyebabkan 3 siswa pretest 100 tidak dapat dihitung N-Gain individualnya.',
  },
  {
    id: 'fb-10',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 19',
    sentenceBefore: 'Saat suhu panas (>32°C), kapiler kulit melebar melalui proses ',
    sentenceAfter: ' untuk melepaskan panas tubuh.',
    acceptedAnswers: ['vasodilatasi'],
    canonicalAnswer: 'vasodilatasi',
    hint: 'Lawan dari vasokonstriksi',
    explanation: 'Vasodilatasi mengalirkan lebih banyak darah ke permukaan kulit saat panas.',
  },
];

export const EXPLAIN_PROMPTS: ExplainPromptItem[] = [
  {
    id: 'exp-1',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB II hal. 10–11; BAB III hal. 24',
    question:
      'Jelaskan dengan bahasa Anda sendiri mengapa model Alessi & Trollip (2001) paling tepat untuk METABODY dibandingkan ADDIE!',
    guidance:
      'Sertakan kekhususan untuk multimedia/game simulasi, 3 tahap + elemen teknis, uji alpha/beta, dan atribut ongoing evaluation.',
    requiredConcepts: [
      { label: 'Dirancang khusus untuk multimedia/simulasi/game', keywords: ['khusus', 'multimedia', 'simulasi', 'game', 'permainan'] },
      { label: '3 tahap (Planning, Design, Development)', keywords: ['planning', 'design', 'development', 'perencanaan', 'perancangan'] },
      { label: 'Elemen teknis (flowchart/storyboard/prototipe)', keywords: ['flowchart', 'storyboard', 'prototipe', 'style manual'] },
      { label: 'Uji alpha & uji beta', keywords: ['alpha', 'beta', 'validasi'] },
      { label: 'Iteratif / ongoing evaluation', keywords: ['iteratif', 'ongoing evaluation', 'berkelanjutan', 'standards'] },
    ],
    idealAnswer:
      'Alessi & Trollip (2001) dipilih karena sejak awal dirancang khusus untuk pengembangan multimedia pembelajaran termasuk simulasi dan game, berbeda dari ADDIE yang bersifat instruksional umum. Model ini merinci tahapan Planning, Design, dan Development yang dilengkapi style manual, flowchart, storyboard, prototipe, serta pengujian bertahap uji alpha dan uji beta. Tiga atributnya (Standards, Ongoing Evaluation, Project Management) menjadikan prosesnya iteratif untuk menyempurnakan logika simulasi dan akurasi konsep METABODY.',
  },
  {
    id: 'exp-2',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38–39; BAB IV hal. 58–61',
    question:
      'Jelaskan mengapa subjek uji beta berjumlah 27 siswa, tetapi analisis normalitas, Wilcoxon, dan N-Gain menggunakan n = 24!',
    guidance:
      'Uraikan keberadaan 3 siswa pretest 100, alasan penyebut nol pada N-Gain, konsep efek plafon, dan konsistensi antar-uji.',
    requiredConcepts: [
      { label: '3 siswa sudah meraih pretest 100', keywords: ['3', 'tiga', '100', 'maksimal'] },
      { label: 'Tidak ada ruang peningkatan / ceiling effect', keywords: ['ruang peningkatan', 'plafon', 'ceiling'] },
      { label: 'Penyebut rumus N-Gain = 0', keywords: ['penyebut', 'nol', '0', 'pembagi'] },
      { label: 'Konsistensi analisis n = 24', keywords: ['24', 'wilcoxon', 'normalitas', 'konsisten'] },
    ],
    idealAnswer:
      'Seluruh 27 siswa kelas VIII-C tetap masuk dalam statistik deskriptif (Mean 81,11 ke 90,00). Namun, 3 siswa (APA, KA1, MSM) memperoleh skor pretest maksimal 100 sehingga tidak memiliki ruang peningkatan (ceiling effect) dan menyebabkan penyebut rumus N-Gain (100 − 100) bernilai nol. Agar analisis konsisten, ketiganya dikeluarkan dari uji Shapiro-Wilk, Wilcoxon, dan N-Gain sehingga n = 24.',
  },
  {
    id: 'exp-3',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 15–16',
    question:
      'Jelaskan hubungan strategi POE (White & Gunstone, 1992) dengan teori Piaget (1964) di dalam METABODY!',
    guidance:
      'Jelaskan alur terkunci, konflik kognitif (disequilibrium), akomodasi/ekuilibrasi, dan tahap operasional formal usia 13–14 tahun.',
    requiredConcepts: [
      { label: 'Alur POE (Prediksi, Eksplorasi, Penjelasan)', keywords: ['prediksi', 'eksplorasi', 'penjelasan', 'poe'] },
      { label: 'Disequilibrium / konflik kognitif', keywords: ['disequilibrium', 'ketidakseimbangan', 'konflik kognitif'] },
      { label: 'Akomodasi / ekuilibrasi ke skema baru', keywords: ['ekuilibrasi', 'akomodasi', 'skema baru', 'pemahaman baru'] },
      { label: 'Operasional formal / hipotetis-deduktif', keywords: ['operasional formal', 'hipotetis', '13', '14'] },
    ],
    idealAnswer:
      'Strategi POE mengunci prediksi siswa sebelum bereksplorasi untuk memunculkan skema awalnya. Bila fakta simulasi di Tab Eksplorasi berbeda dari prediksi, terjadi ketidakseimbangan kognitif (disequilibrium) menurut Piaget (1964) yang diselesaikan lewat Tab Penjelasan hingga terjadi akomodasi dan ekuilibrasi. Manipulasi variabel juga melatih penalaran hipotetis-deduktif siswa kelas VIII (13–14 tahun) pada awal tahap operasional formal.',
  },
  {
    id: 'exp-4',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 64–65; BAB V hal. 66',
    question:
      'Jelaskan perbedaan validitas produk (95,56% & 98,52%) dengan efektivitas produk, serta mengapa keduanya harus diuji terpisah!',
    guidance:
      'Bedakan uji alpha oleh ahli dengan uji beta oleh siswa serta sebutkan 2 kriteria efektivitas.',
    requiredConcepts: [
      { label: 'Validasi ahli hanya mengukur kelayakan isi & desain', keywords: ['kelayakan', 'validitas', 'alpha', 'ahli'] },
      { label: 'Tidak otomatis membuktikan efektivitas', keywords: ['tidak otomatis', 'belum membuktikan', 'berbeda'] },
      { label: 'Efektivitas diuji empiris lewat uji beta', keywords: ['beta', 'pretest', 'posttest', 'empiris'] },
      { label: 'Dua kriteria efektivitas (p < 0,05 & N-Gain ≥ 0,3)', keywords: ['0,05', '0,001', 'n-gain', '0,3', '0,52'] },
    ],
    idealAnswer:
      'Validasi ahli materi (95,56%) dan ahli media (98,52%) pada uji alpha hanya menjamin kelayakan substansi dan desain media menurut pakar, tidak otomatis membuktikan media efektif meningkatkan pemahaman siswa. Efektivitas harus dibuktikan secara empiris melalui uji beta (pretest–posttest) dengan dua kriteria sekaligus: perbedaan signifikan (p < 0,05; hasil p < 0,001) dan rata-rata N-Gain minimal sedang (g ≥ 0,3; hasil 0,52).',
  },
];

export const CASE_BASED_BANK: CaseBasedItem[] = [
  {
    id: 'cb-1',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38–39; BAB IV hal. 59–60',
    scenario:
      'Pada uji beta n = 24 siswa, uji Shapiro-Wilk menghasilkan signifikansi pretest p = 0,031 dan posttest p = 0,019.',
    question: 'Uji hipotesis manakah yang tepat dipilih sesuai prosedur BAB III?',
    options: [
      'Paired Sample t-Test karena subjek kurang dari 30.',
      'Wilcoxon Signed Rank Test karena data berpasangan tidak berdistribusi normal (p < 0,05).',
      'Mann-Whitney U Test karena terdapat dua kali pengukuran.',
      'Independent Sample t-Test untuk membandingkan dua rata-rata.',
    ],
    correctIndex: 1,
    explanation:
      'Data berpasangan yang tidak normal (p < 0,05) tidak memenuhi syarat Paired Sample t-Test, sehingga digunakan uji nonparametrik berpasangan Wilcoxon Signed Rank Test.',
  },
  {
    id: 'cb-2',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 39; BAB IV hal. 60',
    scenario:
      'Peserta didik kode APA memperoleh skor pretest 100 dan posttest 100 pada tes pemahaman konsep.',
    question: 'Bagaimana perlakuan yang tepat terhadap data APA sesuai skripsi?',
    options: [
      'Dimasukkan ke N-Gain dengan skor 1,00.',
      'Dimasukkan ke N-Gain dengan skor 0,00.',
      'Tetap masuk statistik deskriptif (N = 27), tetapi dikeluarkan dari uji normalitas, Wilcoxon, dan N-Gain individual (n = 24) karena penyebut = 0.',
      'Dihapus seluruhnya bahkan dari statistik deskriptif.',
    ],
    correctIndex: 2,
    explanation:
      'Data seluruh 27 siswa tetap dilaporkan di Tabel 4.8 (deskriptif), tetapi 3 siswa pretest 100 dikeluarkan dari n = 24 analisis inferensial dan N-Gain agar tidak terjadi pembagian nol.',
  },
  {
    id: 'cb-3',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 15–16',
    scenario:
      'Sebuah rancangan simulasi memasang musik latar kencang, hiasan kembang api di sudut layar, dan teks panjang di bawah gambar sehingga siswa harus menggulir layar.',
    question: 'Prinsip desain Mayer (2021) manakah yang dilanggar?',
    options: [
      'Prinsip Koherensi dan Kedekatan Ruang (Spatial Contiguity) / Zero-Scroll.',
      'Hanya prinsip Pre-training.',
      'Tidak melanggar prinsip apa pun.',
      'Prinsip Asimilasi Piaget.',
    ],
    correctIndex: 0,
    explanation:
      'Hiasan yang tidak relevan melanggar prinsip Koherensi, sedangkan pemisahan teks yang memaksa gulir layar melanggar Kedekatan Ruang dan membebani kapasitas memori kerja.',
  },
  {
    id: 'cb-4',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB II hal. 17–20 (Tabel 2.1 & 2.2)',
    scenario:
      'Guru ingin mengukur indikator Menafsirkan di Nephron Core dan Membandingkan di Alveoli Airway.',
    question: 'Aktivitas manakah yang paling tepat sesuai Tabel 2.1 dan 2.2?',
    options: [
      'Menghafal daftar nama 4 organ ekskresi.',
      'Membaca makna warna/volume urine pada gelas ukur (Menafsirkan) dan mendeteksi perbedaan udara inspirasi vs ekspirasi pada grafik (Membandingkan).',
      'Menyalin catatan dari papan tulis.',
      'Menjawab cepat tebak kata dalam 30 detik.',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai Tabel 2.1 hal. 17, membaca representasi visual gelas ukur = Menafsirkan, membandingkan inspirasi–ekspirasi = Membandingkan.',
  },
  {
    id: 'cb-5',
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB III hal. 38; BAB IV hal. 56',
    scenario:
      'Ahli materi memberi persentase kelayakan 95,56% (Sangat Layak), namun menuliskan saran penambahan 5 reseptor saraf kulit.',
    question: 'Langkah apa yang wajib dilakukan peneliti sebelum uji beta?',
    options: [
      'Langsung uji beta tanpa revisi karena skor sudah > 80%.',
      'Tetap merevisi penampang kulit Dermis Shield dengan menambahkan 5 reseptor saraf sesuai aturan BAB III hal. 38.',
      'Mengganti validator lain.',
      'Menghapus stasiun Dermis Shield.',
    ],
    correctIndex: 1,
    explanation:
      'BAB III hal. 38 menyatakan secara tegas bahwa butir yang memperoleh catatan ahli tetap direvisi meskipun skor sudah di atas 80%.',
  },
  {
    id: 'cb-6',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB IV hal. 64; BAB V hal. 67',
    scenario:
      'Sebanyak 6 peserta didik (25%) memperoleh N-Gain rendah, semuanya ber-pretest 70–75, dalam 1 pertemuan 3×40 menit.',
    question: 'Rekomendasi operasional manakah yang selaras dengan BAB IV dan BAB V?',
    options: [
      'Melarang siswa pretest rendah menggunakan METABODY.',
      'Guru memberi pendampingan ekstra bagi siswa yang belum optimal serta memakai METABODY dalam beberapa pertemuan dipadukan diskusi kelas.',
      'Menghapus soal tes yang sulit.',
      'Mengurangi organ yang dipelajari.',
    ],
    correctIndex: 1,
    explanation:
      'Sesuai BAB IV hal. 64 (Wouters dkk., 2013; Inhelder & Piaget, 1958) dan BAB V hal. 66–67, diperlukan pendampingan guru dan pelaksanaan multi-pertemuan.',
  },
];
