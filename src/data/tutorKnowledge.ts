import type { TutorEntry } from '../types/thesis';

export const TUTOR_KNOWLEDGE_BASE: TutorEntry[] = [
  {
    id: 'tk-overview',
    title: 'Gambaran Utuh Penelitian dari Awal sampai Akhir',
    topic: 'BAB I — Pendahuluan',
    citation: 'Ringkasan hal. 7; BAB I–V hal. 1–67',
    keywords: [
      'dari awal',
      'ringkasan',
      'gambaran umum',
      'jelaskan penelitian saya',
      'inti skripsi',
      'overview',
      'judul',
    ],
    factFromThesis:
      'Skripsi Nanda Addi Wijaya (2026) berjudul "Pengembangan Game Simulasi Materi Sistem Ekskresi Manusia untuk Meningkatkan Pemahaman Konsep Peserta Didik Kelas VIII SMP" merupakan penelitian R&D dengan model Alessi & Trollip (2001). Produknya adalah METABODY (1 berkas HTML5 luring dengan 4 stasiun: Nephron Core, Dermis Shield, Alveoli Airway, Hepar Lab) beralur Prediksi–Eksplorasi–Penjelasan–Kuis. Uji alpha oleh ahli materi (95,56%) dan ahli media (98,52%) menyatakan Sangat Layak. Uji beta pada 27 siswa kelas VIII-C SMPN 25 Malang (2 Des 2026) menunjukkan kenaikan rata-rata dari 81,11 ke 90,00 (+8,89 poin), Wilcoxon Z = −4,247 (p < 0,001; n = 24), effect size r = 0,61 (Besar), dan rata-rata N-Gain individual 0,52 (Sedang).',
    simpleExplanation:
      'Intinya ada 4 langkah besar: (1) menemukan masalah bahwa proses sistem ekskresi tak kasatmata & sulit dipahami di SMPN 25 Malang; (2) membangun game simulasi luring METABODY agar siswa bisa menguji variabel 4 organ secara interaktif; (3) memvalidasinya ke ahli materi & media hingga sangat layak; dan (4) membuktikan peningkatannya pada 27 siswa VIII-C dengan tetap mengakui 7 keterbatasan desain secara jujur.',
    defenseTip:
      'Saat membuka presentasi sidang, sampaikan alur 30 detik ini secara runtut: Masalah (proses mikroskopis & miskonsepsi) → Solusi (METABODY berbasis POE & Alessi-Trollip) → Bukti Kelayakan (95,56% & 98,52%) → Bukti Efektivitas (81,11 → 90,00; p < 0,001; N-Gain 0,52).',
    followUps: [
      'Mengapa penelitian saya termasuk R&D?',
      'Mengapa menggunakan Alessi & Trollip dibandingkan ADDIE?',
      'Kenapa jumlah data analisis 24 bukan 27?',
    ],
  },
  {
    id: 'tk-rnd',
    title: 'Mengapa Penelitian Ini Termasuk R&D (Research and Development)?',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II subbab 2.1.1 hal. 10; BAB III hal. 24',
    keywords: ['r&d', 'research and development', 'pengembangan', 'sugiyono', 'borg', 'seels', 'richey'],
    factFromThesis:
      'Menurut Sugiyono (2019), R&D adalah metode penelitian untuk menghasilkan produk tertentu sekaligus menguji keefektifan produk tersebut. Borg & Gall (1983) mendefinisikannya sebagai proses sistematis mengembangkan dan memvalidasi produk pendidikan. Dalam Teknologi Pendidikan, Seels & Richey (1994) menempatkan pengembangan sebagai kawasan penerjemahan spesifikasi desain ke dalam bentuk fisik.',
    simpleExplanation:
      'Jika penelitian eksperimen biasa hanya membandingkan metode yang sudah ada, R&D menciptakan solusi barunya terlebih dahulu (METABODY) berdasarkan kebutuhan lapangan, memvalidasinya ke pakar, merevisinya, lalu menguji dampaknya pada peserta didik.',
    defenseTip:
      'Tekankan dua kaki R&D yang sama-sama terjawab dalam skripsi Anda: menghasilkan produk layak (Rumusan Masalah 1) DAN menguji efektivitas produk (Rumusan Masalah 2).',
    followUps: [
      'Bantu saya memahami BAB III',
      'Mengapa memilih model Alessi & Trollip?',
      'Apa kontribusi penelitian bagi Teknologi Pendidikan?',
    ],
  },
  {
    id: 'tk-alessi',
    title: 'Model Pengembangan Alessi & Trollip (2001) vs ADDIE',
    topic: 'BAB III — Metodologi & Alessi-Trollip',
    citation: 'BAB II subbab 2.1.2 hal. 10–11; BAB III hal. 24–29',
    keywords: ['alessi', 'trollip', 'addie', '4-d', 'planning', 'design', 'development', 'bab iii', 'bab 3', 'metodologi'],
    factFromThesis:
      'Model Alessi & Trollip (2001) dipilih karena sejak awal dirancang khusus untuk pengembangan multimedia pembelajaran (tutorial, latihan, permainan, dan simulasi). Terdiri atas 3 tahap (Planning, Design, Development) dan 3 atribut penyeluruh (Standards, Ongoing Evaluation, Project Management) yang bersifat iteratif. Didukung preseden IPA SMP oleh Hotimah & Muhtadi (2017).',
    simpleExplanation:
      'ADDIE ibarat peta jalan umum untuk semua jenis proyek pembelajaran, sedangkan Alessi & Trollip adalah cetak biru bengkel khusus untuk membangun software/game edukasi: ada panduan gaya visual (style manual), flowchart, storyboard, prototipe simulasi, uji alpha (ahli), dan uji beta (siswa).',
    defenseTip:
      'Selalu sebutkan DUA hal: (1) 3 tahap + 3 atributnya, dan (2) sifat iteratif Ongoing Evaluation yang terbukti saat Anda merevisi 5 reseptor saraf kulit sebelum uji beta.',
    followUps: [
      'Apa perbedaan uji alpha dan uji beta?',
      'Apa yang harus saya jawab jika penguji mempertanyakan desain penelitian?',
      'Jelaskan revisi berdasarkan saran ahli materi',
    ],
  },
  {
    id: 'tk-piaget',
    title: 'Hubungan Teori Piaget (1964) & Strategi POE dengan METABODY',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB I hal. 2; BAB II subbab 2.4 hal. 15–16; BAB IV hal. 63–64',
    keywords: ['piaget', 'poe', 'predict', 'observe', 'explain', 'disequilibrium', 'ekuilibrasi', 'operasional formal', 'asimilasi', 'akomodasi'],
    factFromThesis:
      'Menurut Inhelder & Piaget (1958), siswa kelas VIII (13–14 tahun) berada pada awal tahap operasional formal (mulai berpikir abstrak & hipotetis-deduktif), namun sebagian masih transisi dari operasional konkret. Menurut Piaget (1964), pengetahuan dibangun lewat asimilasi dan akomodasi; ketidaksesuaian pengalaman baru dengan skema lama memicu ketidakseimbangan kognitif (disequilibrium) yang mendorong ekuilibrasi. Di METABODY, alur POE (White & Gunstone, 1992) mewajibkan siswa mengunci prediksi sebelum bereksplorasi sehingga prediksi meleset memicu disequilibrium yang diselesaikan di Tab Penjelasan.',
    simpleExplanation:
      'Bayangkan otak siswa seperti rak buku (skema). Saat siswa menebak dan mengunci prediksi lalu melihat simulasi bergerak berbeda dari tebakannya, ia merasa "loh, kok beda?" (disequilibrium). Rasa kaget intelektual itulah yang membuat ia memperhatikan Tab Penjelasan dan menata ulang pemahamannya (ekuilibrasi).',
    defenseTip:
      'Hati-hati dengan pertanyaan kritis: akui jujur (sesuai BAB IV hal. 63) bahwa ekuilibrasi Piaget adalah landasan/interpretasi teoretis dan tidak diukur secara langsung dalam instrumen uji beta.',
    followUps: [
      'Bagaimana teori Mayer diterapkan pada METABODY?',
      'Mengapa pemahaman konsep dibatasi pada C2?',
      'Mengapa METABODY meniadakan nyawa dan batas waktu?',
    ],
  },
  {
    id: 'tk-mayer',
    title: 'Penerapan Cognitive Theory of Multimedia Learning (Mayer, 2021)',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 16; BAB IV hal. 62',
    keywords: ['mayer', 'ctml', 'multimedia learning', 'dual channel', 'limited capacity', 'active processing', 'koherensi', 'spatial contiguity', 'signaling', 'segmenting', 'zero-scroll'],
    factFromThesis:
      'CTML Mayer (2021) bertumpu pada 3 asumsi: Dual Channels (saluran verbal & visual terpisah), Limited Capacity (kapasitas terbatas), dan Active Processing. METABODY menerapkan prinsip Multimedia (SVG + teks singkat), Signaling (hotspot berdenyut & badge parameter), Spatial Contiguity (label/tooltip dekat bagian organ), Segmenting (4 stasiun × 4 tab), Koherensi (tanpa dekorasi mengganggu & zero-scroll), serta Pre-training (Petunjuk & Info Organ). Hasilnya tercermin pada skor 100% aspek Komunikasi Visual dari ahli media.',
    simpleExplanation:
      'Otak siswa punya dua jalur (gambar dan kata) yang kapasitasnya terbatas. Jika layar penuh hiasan atau harus di-scroll naik-turun, memori kerja cepat penuh. METABODY menaruh teks dekat gambar dan memecah materi ke 4 stasiun × 4 tab agar beban kognitif fokus ke konsep ekskresi.',
    defenseTip:
      'Jika diminta bukti keberhasilan desain Mayer di data Anda, tunjuk langsung skor 100% (Mean 5,00) pada aspek Komunikasi Visual oleh Ahli Media (Tabel 4.3 hal. 55).',
    followUps: [
      'Apa perbedaan game simulasi dengan multimedia interaktif biasa?',
      'Jelaskan hasil validasi ahli materi dan ahli media',
    ],
  },
  {
    id: 'tk-wilcoxon',
    title: 'Uji Wilcoxon Signed Rank Test dengan Analogi Sederhana',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38–39; BAB IV hal. 59–60 (Tabel 4.9–4.11)',
    keywords: ['wilcoxon', 'analogi', 'normalitas', 'shapiro', 't-test', 'paired', 'nonparametrik', 'signifikan', 'z = -4,247', 'p < 0,001'],
    factFromThesis:
      'Uji normalitas Shapiro-Wilk (n = 24) menghasilkan p = 0,031 (pretest) dan p = 0,019 (posttest), keduanya < 0,05 sehingga data tidak berdistribusi normal. Karena syarat Paired Sample t-Test tidak terpenuhi, digunakan uji nonparametrik berpasangan Wilcoxon Signed Rank Test (Wilcoxon, 1945). Hasilnya: 23 Positive Ranks (Mean Rank 12,00; Sum 276,00), 0 Negative Ranks, 1 Ties (MAG: 70→70), Z = −4,247, dan Asymp. Sig. (2-tailed) = 0,000 atau p < 0,001 → H₀ ditolak.',
    simpleExplanation:
      'Analogi sederhana: bayangkan Anda ingin menimbang selisih berat 24 pasang apel sebelum dan sesudah perawatan. Paired t-test itu seperti timbangan presisi yang mensyaratkan sebaran data berbentuk lonceng simetris (normal). Karena data kelas VIII-C miring/tidak berbentuk lonceng (Shapiro-Wilk p < 0,05), kita memakai Wilcoxon — yang tidak peduli bentuk lonceng karena bekerja dengan mengurutkan peringkat (rank) besarnya kenaikan tiap siswa. Hasilnya 23 siswa naik peringkat, 0 turun, 1 tetap, sehingga sangat meyakinkan secara statistik (p < 0,001).',
    defenseTip:
      'Ingat dua detail yang sering ditanyakan: (1) tanda minus pada Z = −4,247 berasal dari basis negative ranks di SPSS, bukan berarti nilai turun; (2) p < 0,001 tidak otomatis berarti kenaikan kategori tinggi, maka tetap butuh N-Gain dan effect size r.',
    followUps: [
      'Kenapa jumlah data analisis 24 bukan 27?',
      'Mengapa saya menggunakan N-Gain? Apa beda 0,52 dan 0,47?',
      'Apa arti effect size 0,61?',
    ],
  },
  {
    id: 'tk-ngain',
    title: 'Mengapa Menggunakan N-Gain? Perbedaan 0,52 vs 0,47',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 39; BAB IV hal. 60–61 (Tabel 4.12)',
    keywords: ['n-gain', 'ngain', 'hake', '0,52', '0,47', 'sedang', 'kategori', 'ruang peningkatan'],
    factFromThesis:
      'N-Gain (Hake, 1998) mengukur besarnya peningkatan pemahaman konsep secara proporsional terhadap ruang peningkatan yang tersisa: g = (Posttest − Pretest)/(100 − Pretest). Penelitian ini menghitung N-Gain secara individual pada n = 24 (3 siswa pretest 100 dikeluarkan karena penyebut = 0) menghasilkan rata-rata 0,52 (Sedang: 8 tinggi [33,33%], 10 sedang [41,67%], 6 rendah [25,00%]). Sebagai pembanding, rumus asli Hake berbasis rata-rata kelas (90,00 − 81,11)/(100 − 81,11) menghasilkan 0,47 (juga Sedang).',
    simpleExplanation:
      'Bayangkan dua siswa naik 10 poin: Siswa A dari 50 ke 60 (baru menutup 10/50 = 20% kekurangannya), sedangkan Siswa B dari 80 ke 90 (menutup 10/20 = 50% kekurangannya!). N-Gain menilai secara adil seberapa besar "sisa ruang belajar" yang berhasil ditutup. Jadi 0,52 BUKAN naik 52 poin, melainkan menutup 52% ruang peningkatan tersisa.',
    defenseTip:
      'Jangan pernah mencampurkan 0,52 (rata-rata individual n=24) dan 0,47 (rumus asli Hake rata-rata kelas). Jelaskan alasan menghitung individual: agar Anda tahu bahwa 25% siswa (6 orang ber-pretest 70–75) masih butuh pendampingan.',
    followUps: [
      'Kenapa jumlah data analisis 24 bukan 27?',
      'Apa arti effect size 0,61?',
      'Mengapa N-Gain saya lebih rendah dari Tika dkk. (0,7113)?',
    ],
  },
  {
    id: 'tk-24vs27',
    title: 'Mengapa Data Analisis Statistik Berjumlah 24, Bukan 27?',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 38–39; BAB IV hal. 57–61',
    keywords: ['24', '27', 'bukan 27', 'tiga siswa', '3 siswa', 'pretest 100', 'penyebut nol', 'apa', 'ka1', 'msm', 'mag', 'ties'],
    factFromThesis:
      'Uji beta diikuti oleh 27 peserta didik kelas VIII-C (Tabel 4.7), dan seluruh 27 data tetap masuk statistik deskriptif (Mean 81,11 → 90,00; ketuntasan KKM 85,19% → 96,30%). Namun 3 peserta didik (APA, KA1, MSM) memperoleh nilai pretest 100 sehingga tidak memiliki ruang peningkatan (efek plafon) dan menghasilkan penyebut nol (100 − 100 = 0) pada rumus N-Gain. Demi konsistensi sampel, ketiganya dikeluarkan dari uji Shapiro-Wilk, Wilcoxon, dan N-Gain sehingga n = 24. Adapun 1 siswa yang tetap 70→70 (MAG) tetap masuk n = 24 dan tercatat sebagai Ties = 1 di Wilcoxon.',
    simpleExplanation:
      'Jika skor pretest sudah 100, secara matematika kita tidak bisa membagi dengan nol (100 − 100 = 0) dan siswa tersebut memang tidak mungkin naik ke 105. Karena itu mereka dikeluarkan dari uji peningkatan, sementara siswa yang tetap 70→70 tetap dihitung karena ia punya ruang naik 30 poin tetapi tidak naik.',
    defenseTip:
      'Jawaban ini selalu memukau penguji bila Anda menyebut langsung kode 3 siswa pretest 100 (APA, KA1, MSM) dan 1 siswa tie (MAG: 70→70)!',
    followUps: [
      'Apa arti effect size 0,61?',
      'Apa saja 7 keterbatasan penelitian saya?',
    ],
  },
  {
    id: 'tk-effectsize',
    title: 'Makna Effect Size r = 0,61 (Efek Besar)',
    topic: 'BAB IV — Analisis Statistik',
    citation: 'BAB III hal. 39; BAB IV hal. 60',
    keywords: ['effect size', 'ukuran efek', '0,61', 'fritz', 'akar 48', '48 observasi'],
    factFromThesis:
      'Mengacu Fritz, dkk. (2012), ukuran efek uji Wilcoxon dihitung dengan r = |Z| / √N, di mana N adalah jumlah seluruh observasi pretest dan posttest (24 + 24 = 48). Diperoleh r = 4,247 / √48 = 0,61. Kategori: kecil (0,1 ≤ r < 0,3), sedang (0,3 ≤ r < 0,5), besar (r ≥ 0,5). Jadi r = 0,61 termasuk efek besar.',
    simpleExplanation:
      'Jika p-value hanya menjawab "apakah perbedaannya nyata secara statistik?", effect size r menjawab "seberapa kuat dan konsisten pengaruhnya?". Nilai r = 0,61 sangat kuat karena dari 24 siswa yang punya ruang peningkatan, hampir semuanya (23 siswa) naik dan tidak satu pun yang turun.',
    defenseTip:
      'Siapkan jawaban jika ditanya mengapa r = 0,61 (Besar) sedangkan N-Gain = 0,52 (Sedang): r sensitif pada konsistensi arah peringkat (23 positif, 0 negatif), sedangkan N-Gain sensitif pada seberapa jauh skor mendekati 100 (terpengaruh 6 siswa N-Gain rendah).',
    followUps: [
      'Jelaskan Wilcoxon dengan analogi sederhana',
      'Apa saja 7 keterbatasan penelitian saya?',
    ],
  },
  {
    id: 'tk-design-defense',
    title: 'Menjawab Pertanyaan Penguji Tentang Desain Penelitian & 7 Keterbatasan',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'BAB III hal. 34; BAB IV subbab 4.4.3 hal. 64–65; BAB V hal. 66–67',
    keywords: ['desain penelitian', 'kelompok kontrol', 'one group', 'keterbatasan', 'kelemahan', 'testing effect', 'ceiling effect', 'plafon', 'generalisasi'],
    factFromThesis:
      'Uji beta menggunakan desain praeksperimen One-Group Pretest-Posttest (O₁ X O₂) pada 27 siswa VIII-C dalam 1 pertemuan 3×40 menit. Skripsi mencatat jujur 7 keterbatasan (subbab 4.4.3 hal. 64–65): (1) tanpa kelompok kontrol; (2) potensi testing effect; (3) hanya 1 pertemuan; (4) tes tanpa analisis butir empiris; (5) 1 ahli materi & 1 ahli media tanpa angket respons siswa; (6) 27 siswa dari 1 kelas di 1 sekolah; (7) pretest sudah tinggi (81,11) sehingga muncul ceiling effect.',
    simpleExplanation:
      'Jangan pernah bersikap defensif atau menyangkal kelemahan desain di depan penguji! Kekuatan peneliti yang matang adalah mengakui batas desain secara jujur, menunjukkan mitigasi yang sudah dilakukan (membedakan 20 soal tes dari 20 soal kuis, menelaah isi oleh ahli materi), dan membatasi klaim kesimpulan secara proporsional.',
    defenseTip:
      'Gunakan pola 3 kalimat emas: "Benar Bapak/Ibu, ketiadaan kelompok kontrol merupakan keterbatasan yang saya akui eksplisit pada subbab 4.4.3. Oleh karena itu saya tidak mengklaim kausalitas mutlak 100%, melainkan efektivitas pada konteks uji beta terbatas kelas VIII-C SMPN 25 Malang. Di BAB V saya telah merekomendasikan desain kelompok kontrol dan multi-pertemuan bagi peneliti selanjutnya."',
    followUps: [
      'Apakah ada inkonsistensi di naskah skripsi saya?',
      'Bagaimana mempertanggungjawabkan validitas instrumen tes?',
    ],
  },
  {
    id: 'tk-validation',
    title: 'Hasil Validasi Ahli Materi (95,56%), Ahli Media (98,52%) & Revisi 5 Saraf Kulit',
    topic: 'BAB IV — Produk & Validasi',
    citation: 'BAB IV subbab 4.2 hal. 52–57 (Tabel 4.1–4.6)',
    keywords: ['validasi', 'ahli materi', 'ahli media', '95,56', '98,52', 'revisi', 'saraf', 'endang', 'eka pramono', 'arikunto'],
    factFromThesis:
      'Ahli Materi (Endang Setyawati, S.Pd., M.M., 18 butir): Kelayakan Isi 91,43%, Penyajian 97,14%, Bahasa 100%, Keseluruhan 95,56% (Mean 4,78 — Sangat Layak) dengan revisi penambahan 5 reseptor saraf kulit pada Dermis Shield: sentuhan (S1), tekanan (S2), getaran (S3), suhu (S4), dan nyeri (S5). Ahli Media (Eka Pramono Adi, S.IP., M.Si., 27 butir): RPL 95,56%, Desain Pembelajaran 100%, Komunikasi Visual 100%, Keseluruhan 98,52% (Mean 4,93 — Sangat Layak) tanpa revisi.',
    simpleExplanation:
      'Kedua pakar menilai METABODY jauh di atas batas Sangat Layak (>80% menurut Arikunto, 2013). Meski sudah >80%, saran ahli materi tetap wajib direvisi sebelum uji beta — itulah wujud Ongoing Evaluation Alessi & Trollip.',
    defenseTip:
      'Ingat bahwa validasi ahli hanya membuktikan KELAYAKAN produk, BUKAN efektivitasnya. Selain itu, siapkan klarifikasi atas 2 temuan audit Lampiran 4 & 5 (saran kedua difusi O₂ dan tanggal tanda tangan 2-12-2026).',
    followUps: [
      'Apakah ada inkonsistensi di naskah skripsi saya?',
      'Apa perbedaan validitas produk dan efektivitas produk?',
    ],
  },
  {
    id: 'tk-metabody-organs',
    title: 'Empat Stasiun METABODY dan Mekanisme Organ Ekskresi',
    topic: 'METABODY — Sistem Ekskresi',
    citation: 'BAB I hal. 7; BAB II hal. 18–20; BAB IV hal. 44–51',
    keywords: ['metabody', 'nephron core', 'dermis shield', 'alveoli airway', 'hepar lab', 'ginjal', 'kulit', 'paru', 'hati', 'stasiun', 'organ'],
    factFromThesis:
      'METABODY terdiri atas 4 stasiun HTML5: (1) Nephron Core (Ginjal: uji pemilahan 3 tahap Filtrasi–Reabsorpsi–Augmentasi untuk 6 zat; slider asupan air & garam/gula mengubah volume/warna urine); (2) Dermis Shield (Kulit: slider suhu 15–42°C memicu vasodilatasi >32°C / vasokonstriksi <22°C, keringat, gerak rambut + hotspot & 5 reseptor saraf); (3) Alveoli Airway (Paru-paru: difusi O₂/CO₂/H₂O, slider polutan jelaga, laju napas 16 vs 28 kali/menit, grafik inspirasi 21% O₂/0,04% CO₂ vs ekspirasi 16% O₂/4% CO₂); (4) Hepar Lab (Hati: 3 langkah A–B–C eritrosit → globin+heme → Fe+bilirubin & NH₃+CO₂ → urea ke ginjal).',
    simpleExplanation:
      'Setiap stasiun mengunci 4 tab berurutan: Prediksi → Eksplorasi (3 misi otomatis) → Penjelasan (prediksi vs fakta) → Kuis (5 soal C2), ditambah Info Organ (6 bagian anatomi & 4 gangguan per organ).',
    defenseTip:
      'Jika penguji bertanya bagaimana keterkaitan antarorgan ditunjukkan, sebutkan Langkah C di Hepar Lab: amonia diubah jadi urea di hati lalu mengalir melalui darah menuju ginjal untuk dibuang bersama urine.',
    followUps: [
      'Mengapa memilih sistem ekskresi dan kelas VIII?',
      'Sebutkan 7 indikator C2 Anderson & Krathwohl',
    ],
  },
  {
    id: 'tk-c2',
    title: 'Tujuh Indikator Pemahaman Konsep (C2) Anderson & Krathwohl (2001)',
    topic: 'BAB II — Landasan Teori',
    citation: 'BAB II hal. 16–18 (Tabel 2.1); BAB III hal. 34–35 (Tabel 3.4)',
    keywords: ['c2', 'indikator', 'anderson', 'krathwohl', 'bloom', 'menafsirkan', 'mencontohkan', 'mengklasifikasikan', 'merangkum', 'menyimpulkan', 'membandingkan', 'menjelaskan'],
    factFromThesis:
      'Ketujuh proses kognitif dimensi Memahami (C2) menurut Anderson & Krathwohl (2001) adalah: (1) Menafsirkan (interpreting), (2) Mencontohkan (exemplifying), (3) Mengklasifikasikan (classifying), (4) Merangkum (summarizing), (5) Menyimpulkan (inferring), (6) Membandingkan (comparing), dan (7) Menjelaskan (explaining). Pada kuis internal 20 soal tiap indikator muncul minimal 2 kali; pada tes pretest–posttest 20 soal (Tabel 3.4), enam indikator pertama masing-masing 3 soal dan Menjelaskan 2 soal.',
    simpleExplanation:
      'Pemahaman konsep C2 jauh lebih dalam dari hafalan (C1): siswa harus bisa membaca data gelas ukur/grafik, memberi contoh gangguan, memilah zat tersaring di glomerulus, merangkum jalur urea, menyimpulkan gejala penyakit kuning, membandingkan suhu panas vs dingin, dan menjelaskan mengapa eritrosit tidak masuk urine.',
    defenseTip:
      'Hafalkan 7 kata kerja tersebut berurutan dan 1 contoh soal dari Tabel 3.5 untuk masing-masing indikator.',
    followUps: [
      'Jelaskan penelitian saya dari awal',
      'Bagaimana distribusi 20 soal pretest-posttest?',
    ],
  },
  {
    id: 'tk-audit',
    title: 'Audit Inkonsistensi Naskah Skripsi (Catatan Klarifikasi Penting untuk Sidang)',
    topic: 'BAB V — Penutup & Keterbatasan',
    citation: 'Lintas BAB IV & Lampiran 1–7 (hal. 50–82)',
    keywords: ['inkonsistensi', 'kesalahan', 'audit', 'lampiran', 'salah ketik', 'typo', 'klarifikasi', 'jebakan'],
    factFromThesis:
      'Berdasarkan audit menyeluruh terhadap 93 halaman PDF, terdapat beberapa inkonsistensi yang perlu Anda siapkan klarifikasinya sebelum sidang: (1) Lampiran 4 hal. 77 memuat saran kedua ahli materi ("Proses difusi O₂ di alveolus diperjelas") yang tidak tercatat di Tabel 4.2 & 4.6; (2) Tanggal validasi ahli media di BAB IV hal. 54 tertulis 1 Des 2026 sedangkan tanda tangan Lampiran 5 hal. 80 tertulis 2-12-2026; (3) Keterbatasan kelima hal. 65 menyebut "tanpa guru validator praktisi" padahal ahli materi adalah guru IPA SMPN 25 Malang; (4) Lampiran 1 hal. 72 salah ketik "KELAS VII SMP"; (5) Penomoran lampiran melompat dari Lampiran 5 ke Lampiran 7 & Daftar Isi hal. 10 kosong; (6) Gambar 4.2 masih tertutup modal identitas; (7) Gambar 4.5 melabeli POE sebagai "(ALESSI & TROLLIP, 2001)".',
    simpleExplanation:
      'Mengetahui celah naskah sendiri SEBELUM dosen penguji menemukannya adalah keunggulan besar! Anda bisa segera memperbaiki redaksi/lampiran pascasidang dan menjawab tenang tanpa panik bila ditanya.',
    defenseTip:
      'Buka menu "Analytics & Audit" di aplikasi ini untuk mempelajari strategi klarifikasi satu per satu dari seluruh 8 temuan audit naskah.',
    followUps: [
      'Apa yang harus saya jawab jika penguji mempertanyakan desain penelitian?',
      'Jelaskan hasil validasi ahli materi dan ahli media',
    ],
  },
];
