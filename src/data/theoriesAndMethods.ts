export interface TheoryItem {
  id: string;
  number: string;
  title: string;
  figuresAndYear: string;
  citation: string;
  thesisDefinition: string;
  simpleExplanation: string;
  academicExplanation: string;
  components: string[];
  applicationInThesis: string;
  whyRelevant: string;
  concreteExample: string;
  examinerQuestion: string;
}

export const BAB2_THEORIES: TheoryItem[] = [
  {
    id: 'th-rnd',
    number: '01',
    title: 'Penelitian dan Pengembangan (R&D)',
    figuresAndYear: 'Sugiyono (2019); Borg & Gall (1983); Seels & Richey (1994)',
    citation: 'BAB II subbab 2.1.1 hal. 10',
    thesisDefinition:
      'Metode penelitian yang digunakan untuk menghasilkan produk tertentu sekaligus menguji keefektifan produk tersebut (Sugiyono, 2019). Borg & Gall (1983) memandangnya sebagai proses sistematis mengembangkan dan memvalidasi produk pendidikan. Seels & Richey (1994) menempatkan pengembangan sebagai kawasan penerjemahan spesifikasi desain ke bentuk fisik.',
    simpleExplanation:
      'R&D bukan sekadar meneliti masalah lalu selesai, melainkan menciptakan solusi konkret berbentuk produk (METABODY) lalu membuktikan secara ilmiah apakah produk tersebut layak dan benar-benar bekerja.',
    academicExplanation:
      'Dalam disiplin Teknologi Pendidikan (Seels & Richey, 1994), kawasan pengembangan berdiri sejajar dengan desain, pemanfaatan, pengelolaan, dan penilaian. Penelitian ini memaknai pengembangan sebagai siklus merencanakan, merancang, memproduksi, menguji, dan menyempurnakan METABODY berdasarkan kebutuhan lokal SMPN 25 Malang.',
    components: [
      'Kajian kebutuhan nyata di lapangan',
      'Perancangan spesifikasi desain',
      'Penerjemahan desain ke produk fisik (HTML5)',
      'Validasi ahli dan uji coba lapangan',
      'Revisi hingga produk final',
    ],
    applicationInThesis:
      'Seluruh arsitektur penelitian (BAB I–V) berbentuk R&D untuk menghasilkan game simulasi METABODY yang layak (uji alpha) dan efektif meningkatkan pemahaman konsep (uji beta).',
    whyRelevant:
      'Masalah di SMPN 25 Malang membutuhkan produk media interaktif siap pakai di lab komputer, bukan sekadar survei deskriptif atau korelasi variabel.',
    concreteExample:
      'Studi pendahuluan mengidentifikasi kesulitan proses ekskresi → menghasilkan 1 berkas HTML5 METABODY → diuji ahli (95,56% & 98,52%) → diuji 27 siswa VIII-C.',
    examinerQuestion:
      'Apa perbedaan penelitian R&D yang Anda lakukan dengan eksperimen murni, dan di kawasan mana posisi penelitian ini dalam Teknologi Pendidikan?',
  },
  {
    id: 'th-alessi',
    number: '02',
    title: 'Model Pengembangan Alessi & Trollip',
    figuresAndYear: 'Alessi & Trollip (2001); preseden Hotimah & Muhtadi (2017)',
    citation: 'BAB II subbab 2.1.2 hal. 10–11; BAB III hal. 24–29',
    thesisDefinition:
      'Model pengembangan yang dirancang khusus untuk multimedia pembelajaran interaktif (tutorial, latihan, permainan, dan simulasi), terdiri atas 3 tahap utama (Planning, Design, Development) yang dinaungi 3 atribut (Standards, Ongoing Evaluation, Project Management).',
    simpleExplanation:
      'Berbeda dari resep umum pengembangan pembelajaran, Alessi & Trollip adalah cetak biru khusus untuk membuat perangkat lunak belajar seperti game simulasi, lengkap dengan storyboard, prototipe, uji alpha, dan uji beta.',
    academicExplanation:
      'Keunggulan khas model ini adalah sifat iteratif melalui atribut ongoing evaluation: pengembang dapat kembali ke tahap sebelumnya kapan pun ditemukan ketidaksesuaian konsep, logika interaksi, atau kenyamanan antarmuka, sambil dijaga konsistensinya oleh standards dan project management.',
    components: [
      'Tahap 1: Planning (ruang lingkup, profil siswa, batasan, style manual, sumber)',
      'Tahap 2: Design (ide konten, analisis konsep, deskripsi program, flowchart, storyboard, prototipe)',
      'Tahap 3: Development (produksi teks/grafis/audio/kode, uji alpha + revisi, uji beta + revisi akhir)',
      '3 Atribut Menyeluruh: Standards, Ongoing Evaluation, Project Management',
    ],
    applicationInThesis:
      'Menjadi tulang punggung prosedur penelitian di BAB III: dari penyusunan style manual paper cut-out, flowchart (Gambar 3.2), prototipe logika nefron/kulit, hingga uji alpha (ahli materi & media) dan uji beta (27 siswa VIII-C).',
    whyRelevant:
      'METABODY adalah game simulasi berbasis kode HTML5/SVG yang memerlukan pengujian logika simulasi dan akurasi biologis berulang — sesuatu yang diakomodasi sangat rinci oleh Alessi & Trollip.',
    concreteExample:
      'Pada tahap uji alpha, ahli materi menyarankan penambahan 5 reseptor saraf kulit → direvisi langsung pada penampang SVG Dermis Shield (Gambar 4.32) sebelum uji beta.',
    examinerQuestion:
      'Mengapa Anda memilih Alessi & Trollip dibandingkan ADDIE atau 4-D, padahal penelitian terdahulu banyak memakai model tersebut?',
  },
  {
    id: 'th-media',
    number: '03',
    title: 'Media Pembelajaran',
    figuresAndYear: 'Arsyad (2019)',
    citation: 'BAB II subbab 2.2 hal. 11–12',
    thesisDefinition:
      'Secara etimologis berasal dari bahasa Latin medius (tengah/perantara). Menurut Arsyad (2019), media adalah segala sesuatu yang digunakan untuk menyalurkan pesan dari sumber belajar kepada peserta didik sehingga merangsang perhatian, minat, pikiran, dan perasaan dalam kegiatan belajar.',
    simpleExplanation:
      'Media bukan sekadar pajangan atau alat bantu guru, melainkan jembatan yang membuat proses tak terlihat (seperti nefron menyaring darah) menjadi konkret dan bisa dialami siswa.',
    academicExplanation:
      'Arsyad (2019) menekankan empat fungsi strategis media: memperjelas penyajian pesan agar tidak verbalistis, mengatasi keterbatasan ruang/waktu/daya indra, menumbuhkan motivasi belajar, dan memungkinkan interaksi langsung. Media digital interaktif melampaui media konvensional karena memberi kendali alur dan umpan balik langsung.',
    components: [
      'Memperjelas pesan (anti-verbalisme)',
      'Mengatasi keterbatasan ruang, waktu, dan daya indra',
      'Menumbuhkan motivasi belajar',
      'Memungkinkan interaksi langsung dengan model realitas',
    ],
    applicationInThesis:
      'Menjadi justifikasi utama mengapa buku teks dan gambar statis harus dilengkapi media digital interaktif pada materi sistem ekskresi.',
    whyRelevant:
      'Proses filtrasi di glomerulus, difusi O₂/CO₂ di alveolus, dan perombakan eritrosit di hati berada di luar jangkauan daya indra mata telanjang di kelas.',
    concreteExample:
      'Fungsi mengatasi keterbatasan daya indra diwujudkan lewat animasi perbesaran nefron dan alveolus yang bisa diamati dan diubah parameternya oleh siswa.',
    examinerQuestion:
      'Jika video animasi juga bisa menampilkan proses mikroskopis, mengapa video belum cukup menurut kerangka teori media Anda?',
  },
  {
    id: 'th-multimedia',
    number: '04',
    title: 'Multimedia Pembelajaran Interaktif',
    figuresAndYear: 'Mayer (2021); Alessi & Trollip (2001)',
    citation: 'BAB II subbab 2.3 hal. 12–13',
    thesisDefinition:
      'Mayer (2021) mendefinisikan multimedia sebagai penyajian materi menggunakan kata-kata (teks/narasi) dan gambar (ilustrasi, grafik, animasi, video) secara bersamaan. Disebut interaktif apabila pengguna dapat memberi masukan (memilih menu, menggeser slider, menjawab soal) lalu program memberi respons yang sesuai.',
    simpleExplanation:
      'Multimedia interaktif berbeda dari video satu arah karena siswa memegang kendali: ketika siswa menggeser suhu atau kadar air, layar langsung bereaksi sesuai hukum biologisnya.',
    academicExplanation:
      'Alessi & Trollip (2001) mengklasifikasikan metodologi multimedia menjadi tutorial, hypermedia, drill & practice, simulasi, games, open-ended tools, tes, dan web-based learning. METABODY memadukan simulasi dan permainan sebagai inti, didukung unsur tutorial (Tab Penjelasan & Info Organ) dan tes (Kuis berumpan balik).',
    components: [
      'Penyajian ganda: kata-kata + gambar/animasi',
      'Interaktivitas dua arah (input pengguna → respons sistem)',
      'Integrasi metodologi: Simulasi + Game (inti) + Tutorial + Tes',
    ],
    applicationInThesis:
      'Struktur antarmuka METABODY menyatukan Vector Stage (animasi visual SVG) dengan Control Deck (slider, tombol langkah, hotspot, kuis).',
    whyRelevant:
      'Menjelaskan posisi epistemologis METABODY dalam taksonomi multimedia Alessi & Trollip.',
    concreteExample:
      'Saat siswa menggeser slider asupan air ke "Sedikit" di Nephron Core, program langsung merespons dengan mengecilkan volume urine dan memekatkan warna kuning pada gelas ukur.',
    examinerQuestion:
      'Dalam klasifikasi metodologi multimedia Alessi & Trollip, mengapa METABODY tidak cukup disebut multimedia interaktif biasa?',
  },
  {
    id: 'th-gamesim',
    number: '05',
    title: 'Game Simulasi (Simulation Game)',
    figuresAndYear:
      'Alessi & Trollip (2001); Salen & Zimmerman (2004); Prensky (2001); Garris dkk. (2002); Sitzmann (2011); D’Angelo dkk. (2014); Clark dkk. (2016); Wouters dkk. (2013)',
    citation: 'BAB II subbab 2.4 hal. 13–15',
    thesisDefinition:
      'Perpaduan antara simulasi (model fenomena nyata yang dipelajari lewat interaksi) dan game (sistem konflik buatan beraturan dengan keluaran terukur). Peserta didik berinteraksi dengan model fenomena biologis sambil mengejar tujuan permainan dan diakhiri refleksi (debriefing).',
    simpleExplanation:
      'Simulasi memberi laboratorium mini di layar; unsur game memberi misi, tantangan, dan rasa pencapaian agar siswa tekun bereksplorasi tanpa merasa bosan — namun tanpa batas waktu/nyawa yang membuat panik.',
    academicExplanation:
      'Dalam klasifikasi Alessi & Trollip (2001), METABODY termasuk simulasi tentang sesuatu (proses iteratif biologis dipercepat + manipulasi fisik variabel). Seluruh 6 unsur struktural game Prensky (2001) diterapkan secara terukur, dilengkapi siklus Garris dkk. (2002) di mana Tab Penjelasan berfungsi sebagai debriefing. Meta-analisis membuktikan efektivitasnya: D’Angelo dkk. (g=0,62; dukungan instruksional g=0,49), Sitzmann (deklaratif +11%, prosedural +14%, retensi +9%), Clark dkk. (g=0,33), dan Wouters dkk. (pembelajaran d=0,29, retensi d=0,36).',
    components: [
      'Aturan (Rules): penguncian tab Prediksi → Eksplorasi → Penjelasan → Kuis',
      'Tujuan (Goals): 3 misi pengamatan per stasiun & penuntasan 4 stasiun',
      'Tantangan (Challenge): skenario kasus prediksi & kuis C2',
      'Hasil & Umpan Balik: skor, % penguasaan, badge capaian, progres tersimpan',
      'Interaksi: manipulasi variabel real-time & hotspot',
      'Representasi/Cerita: latar laboratorium virtual dengan 4 stasiun organ',
      'Debriefing (Garris dkk.): Tab Penjelasan',
    ],
    applicationInThesis:
      'METABODY sengaja meniadakan nyawa (lives), batas waktu (timer), dan kompetisi antarpemain agar tantangan bersifat personal dan beban perhatian terfokus pada pemahaman konsep.',
    whyRelevant:
      'Menjawab mengapa produk diberi judul "Game Simulasi" dan membuktikan secara konseptual keenam unsur game terpenuhi secara sahih.',
    concreteExample:
      'Di Dermis Shield, siswa tidak bisa melompat langsung ke kuis; ia harus mengunci prediksi suhu 38°C, menyelesaikan 3 misi pengamatan, meninjau debriefing di Tab Penjelasan, baru membuka Kuis untuk meraih badge.',
    examinerQuestion:
      'Jika tidak ada nyawa, timer, dan leaderboard, apa bukti ilmiah bahwa METABODY benar-benar layak disebut "Game Simulasi"?',
  },
  {
    id: 'th-poe',
    number: '06',
    title: 'Strategi Predict–Observe–Explain (POE)',
    figuresAndYear: 'White & Gunstone (1992)',
    citation: 'BAB I hal. 3; BAB II subbab 2.4 hal. 15',
    thesisDefinition:
      'Strategi pembelajaran sains di mana peserta didik terlebih dahulu memprediksi hasil suatu peristiwa beserta alasannya (Predict), mengamati peristiwa tersebut secara langsung (Observe), lalu menjelaskan perbedaan antara prediksi dan hasil pengamatan (Explain).',
    simpleExplanation:
      'Siswa dipaksa menebak dan mengunci dugaannya dulu sebelum bereksperimen. Saat hasil simulasi ternyata berbeda dari tebakannya, rasa penasaran muncul dan otak terdorong memperbaiki konsep yang keliru.',
    academicExplanation:
      'Meta-analisis D’Angelo dkk. (2014) menegaskan bahwa simulasi dengan dukungan instruksional memberi efek tambahan (g = 0,49) dibanding simulasi polos. POE menjadi kerangka instruksional METABODY karena komitmen terhadap prediksi memunculkan konsepsi awal dan memicu konflik kognitif.',
    components: [
      'Predict (Tab 1 Prediksi): skenario kasus kontekstual yang wajib dikunci sebelum eksplorasi',
      'Observe (Tab 2 Eksplorasi): manipulasi variabel real-time & 3 misi pengamatan terarah',
      'Explain (Tab 3 Penjelasan): membandingkan prediksi siswa vs fakta simulasi & konsep inti',
    ],
    applicationInThesis:
      'Diterapkan secara struktural dan terkunci berurutan di keempat stasiun METABODY (ditambah Tab 4 Kuis untuk evaluasi).',
    whyRelevant:
      'Mencegah siswa hanya mengklik-klik simulasi secara acak tanpa berpikir (trial-and-error pasif).',
    concreteExample:
      'Di Nephron Core, siswa memprediksi kondisi urine Rafi setelah bermain bola 2 jam dan kurang minum → mengunci jawaban → menguji slider asupan air "Sedikit" → membandingkan dugaannya dengan fakta simulasi (sedikit & kuning pekat).',
    examinerQuestion:
      'Mengapa Tab Eksplorasi di METABODY dikunci sebelum siswa mengunci Prediksi? Tidakkah itu membatasi kebebasan eksplorasi?',
  },
  {
    id: 'th-piaget',
    number: '07',
    title: 'Teori Perkembangan Kognitif Jean Piaget',
    figuresAndYear: 'Piaget (1964); Inhelder & Piaget (1958)',
    citation: 'BAB I hal. 2; BAB II subbab 2.4 hal. 15–16; BAB IV hal. 63–64',
    thesisDefinition:
      'Perkembangan kognitif berlangsung melalui interaksi aktif individu dengan lingkungannya. Pengetahuan dibangun lewat asimilasi (memasukkan pengalaman baru ke skema lama) dan akomodasi (mengubah/membentuk skema baru). Ketidaksesuaian memicu disequilibrium (ketidakseimbangan kognitif) yang mendorong ekuilibrasi.',
    simpleExplanation:
      'Siswa kelas VIII (13–14 tahun) baru mulai belajar berpikir abstrak, tapi sebagian masih butuh melihat contoh nyata. Ketika dugaannya meleset di simulasi, "rasa kaget" di pikirannya membuat ia menata ulang pemahamannya secara lebih mantap.',
    academicExplanation:
      'Inhelder & Piaget (1958) menempatkan remaja awal pada tahap operasional formal (berpikir abstrak & bernalar hipotetis-deduktif), namun transisi dari operasional konkret belum merata. METABODY menyediakan visual konkret sekaligus latihan pengujian hipotesis; sementara ketidakseimbangan kognitif dari prediksi keliru diselesaikan melalui Tab Penjelasan.',
    components: [
      'Asimilasi (menyerap pengalaman ke skema yang ada)',
      'Akomodasi (memodifikasi skema saat skema lama tidak cocok)',
      'Disequilibrium (konflik kognitif akibat prediksi meleset)',
      'Ekuilibrasi (pencapaian keseimbangan pemahaman baru)',
      'Tahap Operasional Formal & penalaran hipotetis-deduktif (usia 13–14 tahun)',
    ],
    applicationInThesis:
      'Mendasari alur Prediksi → Eksplorasi → Penjelasan, manipulasi variabel sebab-akibat, serta pembahasan di BAB IV hal. 64 mengapa sebagian siswa masih butuh pendampingan guru (perkembangan abstrak belum merata).',
    whyRelevant:
      'Menghubungkan secara langsung usia kognitif subjek kelas VIII dengan desain pedagogis game simulasi.',
    concreteExample:
      'Siswa menduga saat suhu dingin kapiler melebar (skema keliru) → mengamati di Dermis Shield bahwa suhu <22°C justru membuat kapiler menyempit (vasokonstriksi) → terjadi disequilibrium → membaca Tab Penjelasan → terbentuk skema baru (ekuilibrasi).',
    examinerQuestion:
      'Apakah Anda mengukur secara langsung proses ekuilibrasi Piaget dalam penelitian ini?',
  },
  {
    id: 'th-mayer',
    number: '08',
    title: 'Cognitive Theory of Multimedia Learning (CTML)',
    figuresAndYear: 'Richard E. Mayer (2021)',
    citation: 'BAB II subbab 2.4 hal. 16; BAB IV hal. 62',
    thesisDefinition:
      'Teori pembelajaran multimedia yang bertumpu pada 3 asumsi: saluran verbal dan visual terpisah (dual channels), kapasitas setiap saluran terbatas (limited capacity), dan belajar terjadi lewat pemrosesan aktif memilih, mengorganisasi, dan memadukan informasi (active processing).',
    simpleExplanation:
      'Otak manusia punya dua jalur (mata untuk gambar, telinga/bacaan untuk kata) yang sama-sama mudah penuh. Karena itu layar METABODY dibuat bersih tanpa gulir, tanpa hiasan mengganggu, dan dibagi jadi potongan kecil yang teratur.',
    academicExplanation:
      'Mayer (2021) merumuskan prinsip-prinsip desain multimedia untuk mengelola beban kognitif (cognitive load): multimedia, koherensi, penandaan (signaling), kedekatan ruang (spatial contiguity), segmentasi (segmenting), pelatihan awal (pre-training), dan personalisasi. Penerapannya tercermin pada skor 100% aspek Komunikasi Visual dari ahli media.',
    components: [
      'Asumsi 1: Dual Channels (verbal & visual terpisah)',
      'Asumsi 2: Limited Capacity (kapasitas kerja terbatas)',
      'Asumsi 3: Active Processing (memilih, mengorganisasi, memadukan)',
      '7 Prinsip Desain: Multimedia, Koherensi, Signaling, Spatial Contiguity, Segmenting, Pre-training, Personalisasi',
    ],
    applicationInThesis:
      'Multimedia (ilustrasi SVG + teks singkat), Signaling (hotspot berdenyut & badge parameter), Spatial Contiguity (label & tooltip tepat di dekat organ), Segmenting (4 stasiun × 4 tab), Koherensi (tanpa dekorasi mengganggu & zero-scroll), Pre-training (Petunjuk & Info Organ), Personalisasi (sapaan Student Tag & bahasa komunikatif).',
    whyRelevant:
      'Menjadi dasar rasional seluruh keputusan desain antarmuka HUD zero-scroll METABODY agar siswa tidak mengalami kelebihan beban kognitif.',
    concreteExample:
      'Tooltip kelenjar keringat muncul tepat di dekat titik hotspot dermis (spatial contiguity), bukan di halaman terpisah.',
    examinerQuestion:
      'Berikan contoh konkret bagaimana ketiga asumsi dan prinsip-prinsip Mayer diterapkan di antarmuka METABODY!',
  },
  {
    id: 'th-c2',
    number: '09',
    title: 'Pemahaman Konsep (Taksonomi Bloom Revisi — C2)',
    figuresAndYear: 'Anderson & Krathwohl (2001); Krathwohl (2002)',
    citation: 'BAB I hal. 1, 9; BAB II subbab 2.5 hal. 16–18 (Tabel 2.1)',
    thesisDefinition:
      'Memahami (C2) adalah kemampuan mengonstruksi makna dari pesan pembelajaran (lisan, tulisan, maupun grafis) dengan menghubungkan pengetahuan baru pada pengetahuan yang telah dimiliki, bukan sekadar mengingat kembali (C1).',
    simpleExplanation:
      'Paham bukan berarti hafal definisi. Siswa baru disebut memahami konsep sistem ekskresi bila bisa menafsirkan grafik/warna urine, memberi contoh, mengelompokkan, merangkum, menyimpulkan, membandingkan, dan menjelaskan sebab-akibatnya.',
    academicExplanation:
      'Revisi Taksonomi Bloom memisahkan dimensi pengetahuan dan dimensi proses kognitif (C1–C6). Dimensi memahami (C2) memiliki 7 indikator operasional baku yang dijadikan kisi-kisi baik pada 20 soal kuis internal METABODY maupun 20 soal tes pretest–posttest (Tabel 3.4).',
    components: [
      '1. Menafsirkan (interpreting): mengubah representasi visual/grafik ke kata-kata',
      '2. Mencontohkan (exemplifying): memberi contoh spesifik konsep/gangguan',
      '3. Mengklasifikasikan (classifying): mengelompokkan zat/lapisan organ',
      '4. Merangkum (summarizing): mengabstraksikan tahapan proses',
      '5. Menyimpulkan (inferring): menarik simpulan logis dari data/gejala',
      '6. Membandingkan (comparing): mendeteksi persamaan & perbedaan 2 kondisi',
      '7. Menjelaskan (explaining): membangun model sebab-akibat sistem',
    ],
    applicationInThesis:
      'Ketujuh indikator dipetakan langsung ke setiap stasiun (Tabel 2.1 & 2.2), kuis internal (tiap indikator ≥ 2 soal), serta tes pretest–posttest (Tabel 3.4: 6 indikator × 3 soal + Menjelaskan 2 soal = 20 soal).',
    whyRelevant:
      'Menjawab celah riset terdahulu yang hanya mengukur hasil belajar kognitif secara umum tanpa memetakan ketujuh indikator pemahaman konsep C2.',
    concreteExample:
      'Indikator Menafsirkan diukur lewat soal #3 (menafsirkan urine sedikit kuning pekat) dan #13 (menafsirkan tabel 21% O₂ vs 16% O₂).',
    examinerQuestion:
      'Mengapa pengukuran penelitian Anda dibatasi pada tingkat C2 (memahami), padahal CP IPA Fase D menyebut kata "menganalisis" (C4)?',
  },
  {
    id: 'th-ekskresi',
    number: '10',
    title: 'Materi Sistem Ekskresi Manusia (IPA Fase D)',
    figuresAndYear: 'BSKAP (2025a, 2025b); Maryana dkk. (2024); Lestari dkk. (2024)',
    citation: 'BAB II subbab 2.6 hal. 18–21 (Tabel 2.2)',
    thesisDefinition:
      'Sistem pengeluaran zat sisa metabolisme untuk menjaga homeostasis tubuh yang terdiri atas empat organ utama: ginjal (urine), kulit (keringat & termoregulasi), paru-paru (CO₂ & uap air), dan hati (perombakan eritrosit → bilirubin & detoksifikasi amonia → urea), beserta 16 gangguan kesehatannya.',
    simpleExplanation:
      'Keempat organ bekerja sama membuang "sampah metabolisme" agar tubuh tetap seimbang (homeostasis) — bahkan saling terhubung, misalnya amonia diubah menjadi urea di hati lalu dibuang oleh ginjal.',
    academicExplanation:
      'Dijabarkan dari CP IPA Fase D ke dalam 5 tujuan pembelajaran eksplisit di dalam media dan dipetakan pada 4 stasiun simulasi (Tabel 2.2) untuk menyasar titik-titik miskonsepsi utama hasil studi Dahlina dkk. (2019), khususnya pengeluaran keringat dan zat warna empedu.',
    components: [
      'Ginjal (Nephron Core): Filtrasi (urine primer) → Reabsorpsi (urine sekunder) → Augmentasi (urine sesungguhnya); faktor air, garam/gula, ADH.',
      'Kulit (Dermis Shield): Epidermis, dermis, hipodermis; kelenjar sudorifera; termoregulasi vasodilatasi (>32°C) vs vasokonstriksi (<22°C); + revisi 5 reseptor saraf.',
      'Paru-paru (Alveoli Airway): Difusi O₂, CO₂, H₂O di alveolus; inspirasi (~21% O₂, ~0,04% CO₂) vs ekspirasi (~16% O₂, ~4% CO₂); polutan & laju napas 16 vs 28 kali/menit.',
      'Hati (Hepar Lab): Eritrosit tua → globin + heme → Fe (sumsum tulang) + biliverdin → bilirubin (usus); NH₃ + CO₂ → urea → darah → ginjal.',
    ],
    applicationInThesis:
      'Menjadi konten utama keempat stasiun simulasi, Info Organ (6 anatomi & 4 gangguan per organ), 20 soal kuis internal, dan 20 soal pretest–posttest.',
    whyRelevant:
      'Memastikan akurasi ilmiah selaras buku teks Kurikulum Merdeka Edisi Revisi (Maryana dkk., 2024).',
    concreteExample:
      'Langkah C pada Hepar Lab memvisualisasikan urea hasil pengolahan amonia bergerak melalui darah menuju ginjal, memperlihatkan keterkaitan antarorgan.',
    examinerQuestion:
      'Bagaimana METABODY menunjukkan keterkaitan antarorgan ekskresi, bukan sekadar menyajikan empat organ secara terpisah?',
  },
  {
    id: 'th-prior',
    number: '11',
    title: 'Kajian Penelitian Terdahulu (7 Studi Kunci)',
    figuresAndYear:
      'Zalukhu dkk. (2022); Lubbiyah dkk. (2023); Tika dkk. (2024); Munthe & Adlini (2024); Jumiatin dkk. (2026); Setiawan dkk. (2015); Hotimah & Muhtadi (2017)',
    citation: 'BAB II subbab 2.7 hal. 21–22 (Tabel 2.3)',
    thesisDefinition:
      'Sintesis empiris 7 penelitian pengembangan media web, Arduino, AR, laboratorium virtual, dan multimedia model Alessi & Trollip pada materi sistem ekskresi dan IPA SMP.',
    simpleExplanation:
      'Penelitian sebelumnya membuktikan media digital memang membantu belajar ekskresi, tetapi masing-masing masih punya celah yang belum lengkap — di situlah METABODY masuk mengisi kekosongan.',
    academicExplanation:
      'Kajian ini tidak hanya menjadi pembenaran efektivitas media digital (N-gain 0,62 pada Lubbiyah dkk.; 0,7113 pada Tika dkk.; signifikan pada Jumiatin dkk. & Munthe-Adlini), melainkan juga pijakan pembandingan kritis pada BAB IV hal. 63 (termasuk kehati-hatian membandingkan N-Gain METABODY 0,52 karena perbedaan cakupan 4 organ, instrumen, dan pretest awal).',
    components: [
      'Zalukhu dkk. (2022) — Web 4-D SMP VIII: validitas 94–95%, kepraktisan 87,26%.',
      'Lubbiyah dkk. (2023) — Arduino ADDIE SMP VIII (n=34): fokus ginjal, N-gain 0,62 (sedang).',
      'Tika dkk. (2024) — AR Assemblr Edu SMP: N-gain pemahaman konsep 0,7113 (tinggi).',
      'Munthe & Adlini (2024) — PBL + Lab Virtual SMA XI (n=49): berpengaruh positif.',
      'Jumiatin dkk. (2026) — Lab Virtual SMP VIII: posttest eksperimen 83,14 vs kontrol 79,29 (Mann-Whitney signifikan).',
      'Setiawan dkk. (2015) — Multimedia + Lab Virtual Borg & Gall SMA: validasi 91,17%.',
      'Hotimah & Muhtadi (2017) — Multimedia Alessi & Trollip SMP VII (n=30): layak & tingkatkan pemahaman.',
    ],
    applicationInThesis:
      'Dasar perumusan 5 research gap di BAB II hal. 22 serta pembanding pembahasan efektivitas di BAB IV hal. 62–63.',
    whyRelevant:
      'Menunjukkan bahwa penelitian ini berpijak pada tradisi riset terkini dan memiliki kontribusi diferensial yang terukur.',
    concreteExample:
      'N-Gain METABODY (0,52) lebih rendah dibanding Tika dkk. (0,7113), namun dibahas objektif di BAB IV hal. 63 karena perbedaan instrumen, cakupan 4 organ, 1 pertemuan, dan skor pretest awal yang sudah 81,11.',
    examinerQuestion:
      'Mengapa N-Gain penelitian Anda (0,52) lebih rendah daripada Tika dkk. (0,7113) dan Lubbiyah dkk. (0,62)?',
  },
  {
    id: 'th-gap',
    number: '12',
    title: 'Research Gap & Posisi Penelitian',
    figuresAndYear: 'Sintesis Peneliti berdasarkan Tabel 2.3 (BAB II hal. 22–23)',
    citation: 'BAB I hal. 4; BAB II subbab 2.7 hal. 22–23',
    thesisDefinition:
      'Lima celah penelitian yang dijawab secara terpadu oleh pengembangan game simulasi METABODY.',
    simpleExplanation:
      'Kebaruan METABODY bukan pada satu fitur tunggal, melainkan pada integrasi utuh 4 organ + manipulasi real-time + alur POE terkunci bergaya game + 7 indikator C2 + model Alessi & Trollip untuk SMP.',
    academicExplanation:
      'Menempatkan METABODY pada irisan unik antara simulasi proses ilmiah, pedagogi konflik kognitif POE, gamifikasi non-kompetitif, dan asesmen pemahaman konsep C2 komprehensif dalam paket HTML5 luring yang siap pakai di laboratorium sekolah.',
    components: [
      'Celah 1: Integrasi keempat organ ekskresi beserta keterkaitannya (bukan parsial 1 organ).',
      'Celah 2: Manipulasi variabel real-time dengan konsekuensi teramati dalam format game menantang.',
      'Celah 3: Penanaman alur POE terkunci bertahap + perbandingan prediksi vs fakta.',
      'Celah 4: Pemetaan eksplisit kuis & tes pada ketujuh indikator C2 Anderson & Krathwohl.',
      'Celah 5: Penerapan model Alessi & Trollip pada materi sistem ekskresi jenjang SMP.',
    ],
    applicationInThesis:
      'Menjadi argumen utama kebaruan (novelty) saat menjawab Penguji 1 (Theoretical Examiner).',
    whyRelevant:
      'Tanpa research gap yang tajam, penelitian R&D akan dianggap sekadar mengulang pembuatan media yang sudah banyak ada.',
    concreteExample:
      'Berbeda dengan media AR yang hanya memutar model 3D statis, METABODY mewajibkan siswa mengunci hipotesis dulu lalu membuktikannya lewat eksperimen slider variabel.',
    examinerQuestion:
      'Apa kebaruan (novelty) sejati dari penelitian Anda dibanding puluhan media sistem ekskresi yang sudah ada?',
  },
];

export const MEDIA_COMPARISON_TABLE = [
  {
    dimension: 'Fokus Utama',
    simulasi: 'Memodelkan fenomena/sistem nyata agar pengguna mengamati sebab-akibat variabel.',
    gameEdukasi: 'Menghadirkan konflik buatan, aturan, tantangan, skor, dan keseruan bermain sambil belajar.',
    multimediaInteraktif: 'Menyajikan kombinasi teks, gambar, animasi, dan navigasi dua arah (menu/tombol).',
    gameSimulasi: 'Memadukan model simulasi fenomena nyata dengan struktur permainan (misi, penguncian tahap, tantangan, badge) & debriefing.',
  },
  {
    dimension: 'Peran Pengguna',
    simulasi: 'Mengubah variabel dan mengamati respons model tanpa struktur level/misi permainan.',
    gameEdukasi: 'Bermain menyelesaikan tantangan/kuis, tetapi tidak selalu memodelkan proses ilmiah secara dinamis.',
    multimediaInteraktif: 'Mengendalikan navigasi informasi dan menerima umpan balik, namun umumnya dominan penyajian konten.',
    gameSimulasi: 'Mengunci prediksi, memanipulasi variabel simulasi real-time, menuntaskan misi, merefleksi fakta, dan meraih badge.',
  },
  {
    dimension: 'Risiko Pedagogis Jika Berdiri Sendiri',
    simulasi: 'Rawan dieksplorasi acak tanpa arah jika tanpa dukungan instruksional (D’Angelo dkk., 2014: g = 0,49 untuk tambahan dukungan).',
    gameEdukasi: 'Rawan fokus pada poin/kecepatan (drill) tanpa membangun model mental proses ilmiah.',
    multimediaInteraktif: 'Cenderung tetap pasif (baca-klik-lanjut) untuk proses mikroskopis yang dinamis.',
    gameSimulasi: 'Harus menghindari unsur kompetitif/timer berlebih agar tidak mengalihkan fokus dari pemahaman konsep.',
  },
  {
    dimension: 'Posisi METABODY',
    simulasi: 'Unsur inti: simulasi tentang sesuatu (iteratif/proses biologis + manipulasi fisik variabel).',
    gameEdukasi: 'Unsur inti: 6 unsur Prensky (aturan, tujuan, tantangan, hasil/umpan balik, interaksi, representasi) tanpa nyawa/timer.',
    multimediaInteraktif: 'Unsur pendukung: prinsip Mayer (CTML), Info Organ (tutorial), dan Kuis berumpan balik (tes).',
    gameSimulasi: 'IDENTITAS PRODUK METABODY: Game Simulasi HTML5 berbingkai strategi POE pada 4 organ ekskresi.',
  },
];

export interface AlessiStage {
  id: 'planning' | 'design' | 'development';
  name: string;
  indonesianName: string;
  citation: string;
  purpose: string;
  steps: Array<{ title: string; implementation: string }>;
}

export const ALESSI_TROLLIP_MODEL: {
  stages: AlessiStage[];
  attributes: Array<{ id: string; name: string; indonesian: string; role: string; inMetabody: string }>;
} = {
  stages: [
    {
      id: 'planning',
      name: 'Planning',
      indonesianName: 'Perencanaan',
      citation: 'BAB III subbab 3.2.1 hal. 25–26',
      purpose:
        'Menentukan arah, ruang lingkup materi, karakteristik pengguna, batasan teknis, dokumen perencanaan, serta sumber-sumber pengembangan.',
      steps: [
        {
          title: '1. Identifikasi Kebutuhan & Ruang Lingkup',
          implementation:
            'Observasi pembelajaran IPA VIII SMPN 25 Malang, wawancara guru IPA, studi dokumen CP IPA Fase D (BSKAP 2025a/b), buku siswa & guru IPA VIII (Maryana dkk. 2024; Lestari dkk. 2024), serta literatur miskonsepsi.',
        },
        {
          title: '2. Analisis Karakteristik Peserta Didik',
          implementation:
            'Profil siswa kelas VIII (13–14 tahun): awal tahap operasional formal (sebagian transisi dari operasional konkret), mampu mengoperasikan komputer/browser, minat tinggi pada media digital.',
        },
        {
          title: '3. Analisis Kebutuhan Pembelajaran & Batasan',
          implementation:
            'Menjabarkan CP menjadi 5 tujuan pembelajaran, 4 organ ekskresi, 7 indikator C2. Batasan teknis: 1 berkas HTML5 luring, muat 1 layar (zero-scroll) pada 1280×720 hingga 1920×1080 untuk lab komputer sekolah.',
        },
        {
          title: '4. Penyusunan Dokumen Perencanaan & Style Manual',
          implementation:
            'Menetapkan deskripsi produk, jadwal, dan panduan gaya visual: gaya paper cut-out, palet biru kobalt–merah–kuning, tipografi, bentuk tombol, dan pola navigasi konsisten.',
        },
        {
          title: '5. Penentuan Sumber-Sumber',
          implementation:
            'Sumber konten (buku teks Kurikulum Merdeka, jurnal), sumber teknis (PC, HTML5/CSS3/JS, browser), sumber manusia (ahli materi, ahli media, guru IPA, siswa kelas VIII SMPN 25 Malang).',
        },
        {
          title: '6. Curah Gagasan Awal & Penentuan Tampilan (Look and Feel)',
          implementation:
            'Menetapkan konsep laboratorium virtual dengan 4 stasiun organ yang dituntaskan lewat misi dalam format panel kendali HUD layar penuh.',
        },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      indonesianName: 'Perancangan',
      citation: 'BAB III subbab 3.2.2 hal. 26–28',
      purpose:
        'Mengubah hasil perencanaan menjadi cetak biru operasional yang terstruktur dan siap diproduksi menjadi kode program.',
      steps: [
        {
          title: '1. Pengembangan Ide Konten & Mekanika Game',
          implementation:
            'Menentukan variabel manipulasi tiap organ (asupan air, kadar garam/gula, suhu 15–42°C, polutan, laju napas 16/28), skenario prediksi kontekstual, 3 misi per stasiun, penguncian tab, skor, dan badge.',
        },
        {
          title: '2. Analisis Tugas dan Konsep',
          implementation:
            'Memetakan konsep inti, urutan penyajian, hubungan sebab-akibat, dan penyelarasan dengan 7 indikator C2 (menghasilkan Tabel 2.2).',
        },
        {
          title: '3. Deskripsi Program Awal',
          implementation:
            'Merancang arsitektur layar: HUD, Lab Hub, dan Simulation Console (Vector Stage + Control Deck), aturan kunci tab, Info Organ, kuis, dan umpan balik.',
        },
        {
          title: '4. Penyusunan Flowchart & Storyboard',
          implementation:
            'Flowchart navigasi (Gambar 3.2 hal. 28) memetakan alur dari buka index.html → Identitas → Lab Hub → 4 Stasiun → Tab 1–4 → Skor/Badge; Storyboard merinci tata letak dan interaksi tiap layar.',
        },
        {
          title: '5. Pembuatan Prototipe',
          implementation:
            'Menguji kelayakan logika simulasi sebelum produksi penuh, khususnya aliran partikel nefron, perubahan volume/warna urine, serta respons kulit terhadap perubahan suhu.',
        },
      ],
    },
    {
      id: 'development',
      name: 'Development',
      indonesianName: 'Pengembangan',
      citation: 'BAB III subbab 3.2.3 hal. 28–29',
      purpose:
        'Mewujudkan rancangan menjadi produk HTML5 fungsional, lalu memvalidasi dan mengujinya secara bertahap hingga menjadi produk final.',
      steps: [
        {
          title: '1. Produksi Teks, Grafis SVG, Audio & Pengkodean',
          implementation:
            'Merangkai seluruh antarmuka, ilustrasi organ SVG beranimasi, logika simulasi, efek suara Web Audio API, dan penyimpanan progres ke dalam 1 berkas HTML5 tanpa pustaka eksternal.',
        },
        {
          title: '2. Uji Alpha (Validasi Ahli)',
          implementation:
            'Evaluasi ahli materi (18 butir: isi, penyajian, bahasa → 95,56%) dan ahli media (27 butir: RPL, desain pembelajaran, komunikasi visual → 98,52%).',
        },
        {
          title: '3. Revisi Produk Pasca Uji Alpha',
          implementation:
            'Menambahkan 5 reseptor saraf kulit (sentuhan S1, tekanan S2, getaran S3, suhu S4, nyeri S5) pada Dermis Shield sesuai saran ahli materi; ahli media menyatakan layak tanpa revisi.',
        },
        {
          title: '4. Uji Beta (Uji Coba Lapangan Terbatas)',
          implementation:
            'Dilaksanakan 2 Desember 2026 di lab komputer SMPN 25 Malang pada 27 siswa kelas VIII-C selama 1 pertemuan (3 × 40 menit) dengan desain One-Group Pretest-Posttest (20 soal C2).',
        },
        {
          title: '5. Revisi Akhir & Penetapan Produk Final',
          implementation:
            'Berdasarkan pengamatan langsung, media berjalan lancar tanpa kendala teknis pada seluruh komputer lab sehingga tidak diperlukan revisi akhir dan ditetapkan sebagai produk final.',
        },
      ],
    },
  ],
  attributes: [
    {
      id: 'standards',
      name: 'Standards',
      indonesian: 'Standar',
      role: 'Menjaga konsistensi kualitas, ketepatan ilmiah, keterbacaan, dan identitas antarmuka di seluruh tahapan.',
      inMetabody:
        'Diwujudkan lewat Style Manual (gaya paper cut-out, palet biru kobalt–merah–kuning, zero-scroll 1280×720–1920×1080), akurasi simbol kimia (O₂, CO₂, H₂O, NH₃), dan aksesibilitas.',
    },
    {
      id: 'evaluation',
      name: 'Ongoing Evaluation',
      indonesian: 'Evaluasi Berkelanjutan',
      role: 'Memastikan setiap keluaran tahap ditinjau secara iteratif sehingga peneliti bisa kembali memperbaiki tahap sebelumnya sebelum terlambat.',
      inMetabody:
        'Peninjauan berulang akurasi konsep, logika aliran partikel prototipe, revisi 5 saraf kulit pada uji alpha, hingga pemantauan teknis selama uji beta.',
    },
    {
      id: 'pm',
      name: 'Project Management',
      indonesian: 'Manajemen Proyek',
      role: 'Mengatur alokasi waktu, sumber daya teknis/konten/manusia, dan koordinasi jadwal perizinan hingga uji lapangan.',
      inMetabody:
        'Penjadwalan izin penelitian (14 Sep–2 Des 2026), koordinasi validasi ahli materi & media, serta kesiapan 1 pertemuan 3×40 menit di lab komputer SMPN 25 Malang.',
    },
  ],
};

export interface WhyMethodChallenge {
  id: string;
  question: string;
  citation: string;
  options: string[];
  correctIndex: number;
  thesisArgument: string;
  wrongExplanation: string;
}

export const WHY_THIS_METHOD_CHALLENGES: WhyMethodChallenge[] = [
  {
    id: 'wm-1',
    question: 'Mengapa penelitian ini memilih model pengembangan Alessi & Trollip (2001) dibandingkan ADDIE atau 4-D?',
    citation: 'BAB II hal. 10–11; BAB III hal. 24',
    options: [
      'Karena Alessi & Trollip memiliki lebih sedikit tahapan sehingga lebih cepat selesai tanpa revisi.',
      'Karena Alessi & Trollip dirancang khusus untuk pengembangan multimedia pembelajaran (termasuk simulasi dan game) dengan flowchart, storyboard, prototipe, uji alpha–beta, dan atribut ongoing evaluation yang iteratif.',
      'Karena ADDIE dan 4-D tidak bisa digunakan untuk penelitian pendidikan di tingkat SMP.',
      'Karena Alessi & Trollip mewajibkan penggunaan desain eksperimen dengan kelompok kontrol.',
    ],
    correctIndex: 1,
    thesisArgument:
      'Dalam skripsi (BAB II hal. 10–11 & BAB III hal. 24), pemilihan model disesuaikan dengan karakteristik produk. METABODY adalah game simulasi berbasis HTML5 yang menuntut perancangan antarmuka, logika simulasi, prototipe, serta pengujian bertahap uji alpha dan uji beta dengan evaluasi berkelanjutan — seluruhnya terwadahi secara spesifik dalam Alessi & Trollip (2001).',
    wrongExplanation:
      'Bukan soal lebih singkat atau ADDIE tidak bisa dipakai di SMP; melainkan kesesuaian spesifik Alessi & Trollip untuk perangkat lunak multimedia/simulasi interaktif.',
  },
  {
    id: 'wm-2',
    question: 'Mengapa butir soal pretest–posttest (Tabel 3.5) dibuat berbeda dari 20 soal kuis di dalam METABODY?',
    citation: 'BAB III subbab 3.4.2 hal. 34',
    options: [
      'Agar hasil posttest tidak dipengaruhi oleh hafalan jawaban kuis yang baru saja dikerjakan siswa di dalam media.',
      'Karena kuis di dalam media tidak mengacu pada tujuh indikator C2 Anderson & Krathwohl.',
      'Karena soal kuis di dalam media tidak memiliki umpan balik jawaban benar.',
      'Agar tingkat kesulitan posttest jauh lebih mudah dibandingkan soal kuis.',
    ],
    correctIndex: 0,
    thesisArgument:
      'BAB III hal. 34 menegaskan secara eksplisit: "Butir tes berbeda dari soal kuis di dalam media agar hasil tes tidak dipengaruhi oleh hafalan jawaban kuis." Keduanya tetap mengukur tujuh indikator C2 yang sama, tetapi dengan butir berbeda agar benar-benar mencerminkan pemahaman konsep.',
    wrongExplanation:
      'Baik kuis internal maupun tes pretest–posttest sama-sama memetakan 7 indikator C2 dan kuis internal memiliki umpan balik. Pembedaan butir ditujukan untuk mencegah efek hafalan jawaban kuis.',
  },
  {
    id: 'wm-3',
    question: 'Mengapa pengujian normalitas menggunakan uji Shapiro-Wilk, bukan hanya Kolmogorov-Smirnov?',
    citation: 'BAB III subbab 3.5 hal. 38',
    options: [
      'Karena Shapiro-Wilk hanya dipakai untuk data yang tidak berdistribusi normal.',
      'Karena jumlah subjek yang dianalisis kurang dari 50 (n = 24), sesuai acuan Shapiro & Wilk (1965).',
      'Karena SPSS tidak dapat mengeluarkan output Kolmogorov-Smirnov untuk data pretest–posttest.',
      'Karena Shapiro-Wilk tidak memerlukan penentuan taraf signifikansi p > 0,05.',
    ],
    correctIndex: 1,
    thesisArgument:
      'BAB III hal. 38 menjelaskan bahwa uji Shapiro-Wilk (Shapiro & Wilk, 1965) dipilih karena jumlah subjek yang dianalisis kurang dari 50 (n = 24). Meskipun Tabel 4.9 juga menampilkan hasil Kolmogorov-Smirnov (0,038 & 0,003), dasar pengambilan keputusan utamanya adalah Shapiro-Wilk (0,031 & 0,019 < 0,05).',
    wrongExplanation:
      'Shapiro-Wilk adalah uji normalitas yang paling akurat untuk sampel kecil (< 50), bukan hanya untuk data tidak normal, dan tetap menggunakan ambang p > 0,05.',
  },
  {
    id: 'wm-4',
    question: 'Mengapa penelitian menggunakan desain One-Group Pretest-Posttest (O₁ X O₂) pada uji beta?',
    citation: 'BAB III hal. 29, 34; BAB IV hal. 64–65',
    options: [
      'Karena desain ini sudah cukup untuk membuktikan hubungan sebab-akibat kausal murni 100%.',
      'Karena uji beta Alessi & Trollip pada penelitian ini difokuskan sebagai uji coba terbatas pada satu kelas (VIII-C, 27 siswa) dalam kondisi mendekati penggunaan nyata di lab komputer, dengan tetap mengakui ketiadaan kelompok kontrol sebagai keterbatasan.',
      'Karena SMP Negeri 25 Malang hanya memiliki satu kelas VIII secara keseluruhan.',
      'Karena uji Wilcoxon hanya dapat dilakukan pada desain tanpa kelompok kontrol.',
    ],
    correctIndex: 1,
    thesisArgument:
      'Pada BAB III hal. 29 & 34, uji beta dilakukan secara terbatas pada satu kelas (VIII-C, 27 peserta didik) menggunakan desain praeksperimen One-Group Pretest-Posttest (Sugiyono, 2019). Peneliti secara jujur mengakui pada BAB IV subbab 4.4.3 bahwa ketiadaan kelompok pembanding membuat peningkatan nilai belum dapat dipastikan 100% hanya disebabkan METABODY, sehingga menyarankan kelompok kontrol untuk peneliti selanjutnya.',
    wrongExplanation:
      'Desain praeksperimen tidak membuktikan kausalitas murni secara kuat. Kekuatan pertanggungjawabannya adalah keterbukaan ilmiah pada keterbatasan penelitian (BAB IV hal. 64–65).',
  },
  {
    id: 'wm-5',
    question: 'Mengapa METABODY menetapkan dua kriteria kelayakan sekaligus efektivitas secara terpisah?',
    citation: 'BAB III hal. 38–39; BAB IV hal. 62',
    options: [
      'Karena hasil validasi ahli yang tinggi (95,56% dan 98,52%) hanya menilai kualitas isi/desain menurut pakar, dan tidak otomatis membuktikan bahwa media efektif meningkatkan pemahaman konsep peserta didik.',
      'Karena nilai validasi ahli di atas 80% secara otomatis menjamin N-Gain tinggi.',
      'Karena uji efektivitas hanya menilai keindahan antarmuka menurut ahli media.',
      'Karena kriteria kelayakan menggunakan uji Wilcoxon sedangkan efektivitas menggunakan Arikunto.',
    ],
    correctIndex: 0,
    thesisArgument:
      'Validasi ahli (uji alpha) menjawab Rumusan Masalah 1 (kelayakan isi, penyajian, bahasa, RPL, desain, komunikasi visual menurut Arikunto > 60%). Efektivitas menjawab Rumusan Masalah 2 melalui uji empiris pada siswa (uji beta) yang harus memenuhi DUA syarat sekaligus: signifikansi p < 0,05 DAN rata-rata N-Gain minimal sedang (g ≥ 0,3).',
    wrongExplanation:
      'Validitas/kelayakan produk berbeda total dengan efektivitas belajar. Media bisa sangat bagus menurut ahli namun tetap perlu dibuktikan dampaknya pada pemahaman siswa.',
  },
];

export interface LimitationItem {
  number: string;
  title: string;
  citation: string;
  thesisStatement: string;
  examinerAttack: string;
  academicDefense: string;
  futureSolution: string;
}

export const BAB5_LIMITATIONS: LimitationItem[] = [
  {
    number: '01',
    title: 'Tidak Adanya Kelompok Kontrol (Desain Praeksperimen)',
    citation: 'BAB IV subbab 4.4.3 hal. 64; BAB V hal. 66–67',
    thesisStatement:
      'Uji beta menggunakan desain praeksperimen one-group pretest-posttest tanpa kelompok pembanding sehingga peningkatan nilai belum dapat dipastikan sepenuhnya disebabkan oleh penggunaan METABODY.',
    examinerAttack:
      'Bagaimana Anda yakin kenaikan 8,89 poin benar-benar karena METABODY, bukan karena faktor lain seperti belajar biasa atau suasana lab komputer?',
    academicDefense:
      'Saya mengakui secara terbuka bahwa desain praeksperimen tanpa kelompok kontrol belum dapat mengisolasi kausalitas secara mutlak. Oleh karena itu, dalam BAB IV hal. 63–64 dan BAB V hal. 66 saya memaknai hasil ini sebagai efektivitas pada konteks uji beta terbatas kelas VIII-C, bukan klaim kausalitas mutlak, dan merekomendasikan desain kuasi-eksperimen dengan kelompok kontrol pada penelitian lanjutan.',
    futureSolution:
      'Menggunakan desain eksperimen/kuasi-eksperimen dengan kelompok kontrol (kelas pembanding) untuk menguji keunggulan komparatif METABODY.',
  },
  {
    number: '02',
    title: 'Potensi Efek Pengujian (Testing Effect)',
    citation: 'BAB IV subbab 4.4.3 hal. 65',
    thesisStatement:
      'Pretest dan posttest menggunakan butir soal yang sama dan dilaksanakan dalam satu kali pertemuan sehingga sebagian peningkatan nilai mungkin dipengaruhi keakraban peserta didik terhadap soal sebelumnya.',
    examinerAttack:
      'Soal pretest dan posttest Anda sama persis dan dikerjakan di hari yang sama. Bukankah kenaikan nilai bisa jadi hanya karena siswa ingat soal pretest?',
    academicDefense:
      'Benar, potensi testing effect merupakan ancaman validitas internal yang saya catat eksplisit di subbab 4.4.3. Untuk meminimalkan bias hafalan dari media, 20 soal pretest–posttest telah dibedakan sepenuhnya dari 20 soal kuis internal METABODY dan tidak diberi pembahasan jawaban pretest sebelum perlakuan. Namun untuk penelitian selanjutnya, penggunaan soal paralel atau jeda antarpertemuan sangat disarankan.',
    futureSolution:
      'Menggunakan dua paket soal ekuivalen (paralel) atau memberi jeda waktu antarpertemuan sebelum posttest.',
  },
  {
    number: '03',
    title: 'Penggunaan Media Hanya Satu Kali Pertemuan (3 × 40 Menit)',
    citation: 'BAB IV hal. 64–65; BAB V hal. 67',
    thesisStatement:
      'Penggunaan media hanya berlangsung satu kali pertemuan selama 3 × 40 menit sehingga belum menggambarkan pengaruh jangka panjang maupun retensi pemahaman konsep.',
    examinerAttack:
      'Empat organ ekskresi dipadatkan dalam satu pertemuan 3×40 menit — bukankah itu terlalu padat sehingga 25% siswa masih N-Gain rendah?',
    academicDefense:
      'Betul sekali, hal itulah yang saya bahas di BAB IV hal. 64 merujuk meta-analisis Wouters dkk. (2013) bahwa serious game lebih efektif apabila dimainkan dalam beberapa sesi dan dipadukan diskusi kelas. Keenam siswa ber-N-Gain rendah (pretest 70–75) kemungkinan memerlukan waktu eksplorasi lebih panjang dan pendampingan guru. Karena itu di BAB V hal. 67 saya menyarankan guru menggunakan METABODY dalam beberapa kali pertemuan.',
    futureSolution:
      'Implementasi multi-pertemuan dipadukan diskusi kelas (debriefing klasikal) serta pengujian retensi jangka panjang.',
  },
  {
    number: '04',
    title: 'Instrumen Tes Belum Melalui Analisis Butir Empiris',
    citation: 'BAB III hal. 34; BAB IV subbab 4.4.3 hal. 65',
    thesisStatement:
      'Validitas tes ditetapkan melalui telaah isi oleh ahli materi tanpa analisis butir secara empiris seperti uji reliabilitas, tingkat kesukaran, dan daya beda.',
    examinerAttack:
      'Jika soal tes tidak diuji reliabilitas dan daya bedanya secara empiris, bagaimana Anda mempertanggungjawabkan kualitas instrumen pengukurnya?',
    academicDefense:
      'Instrumen disusun ketat berdasarkan kisi-kisi 7 indikator C2 Anderson & Krathwohl (Tabel 3.4), CP IPA Fase D, dan buku teks resmi, lalu melalui validitas isi (expert judgment) oleh guru IPA/ahli materi. Saya menyadari secara metodologis bahwa tanpa uji coba instrumen di luar sampel untuk menghitung reliabilitas (KR-20/Alpha) dan daya beda, bukti psikometris masih terbatas pada validitas isi — dan hal ini saya tulis jujur sebagai keterbatasan keempat.',
    futureSolution:
      'Melakukan uji coba instrumen pada kelas lain terlebih dahulu untuk analisis validitas empiris, reliabilitas, tingkat kesukaran, dan daya beda butir.',
  },
  {
    number: '05',
    title: 'Validator Terbatas Satu Ahli per Bidang & Tanpa Angket Respons Siswa',
    citation: 'BAB IV hal. 61, 65',
    thesisStatement:
      'Kelayakan media dinilai oleh satu ahli materi dan satu ahli media tanpa melibatkan guru sebagai validator praktisi terpisah maupun angket respons peserta didik.',
    examinerAttack:
      'Mengapa hanya menggunakan satu ahli materi dan satu ahli media, serta tidak mengambil angket respons atau kepraktisan siswa saat uji beta?',
    academicDefense:
      'Kedua validator dipilih berdasarkan kepakaran langsung (guru IPA SMPN 25 Malang untuk materi dan dosen TEP UM untuk media), sehingga penilaian telah mencakup substansi kurikulum maupun standar rekayasa multimedia. Uji beta difokuskan pada pengukuran efektivitas (pretest–posttest) dan pengamatan kelancaran teknis langsung. Ke depan, pelibatan lebih dari satu validator per bidang dan angket respons/kepraktisan siswa akan memperkaya triangulasi data.',
    futureSolution:
      'Melibatkan minimal dua validator per bidang, validasi praktisi guru terpisah, serta angket respons/usabilitas peserta didik.',
  },
  {
    number: '06',
    title: 'Subjek Terbatas 27 Peserta Didik dari Satu Kelas di Satu Sekolah',
    citation: 'BAB IV subbab 4.4.3 hal. 65; BAB V hal. 67',
    thesisStatement:
      'Subjek uji beta terbatas pada 27 peserta didik kelas VIII-C SMP Negeri 25 Malang sehingga hasil penelitian belum dapat digeneralisasikan pada seluruh peserta didik kelas VIII SMP.',
    examinerAttack:
      'Apakah Anda berani menyimpulkan bahwa METABODY efektif untuk seluruh siswa kelas VIII SMP di Indonesia?',
    academicDefense:
      'Tidak. Sebagaimana tertulis di Kesimpulan BAB V hal. 66, kesimpulan efektivitas dibatasi secara spesifik pada peserta didik kelas VIII SMP Negeri 25 Malang. Generalisasi ke populasi yang lebih luas memerlukan pengujian pada sekolah dan karakteristik peserta didik yang beragam.',
    futureSolution:
      'Uji coba skala luas di beberapa kelas dan sekolah dengan latar fasilitas serta kemampuan awal siswa yang bervariasi.',
  },
  {
    number: '07',
    title: 'Skor Pretest Sudah Tinggi — Potensi Efek Plafon (Ceiling Effect)',
    citation: 'BAB IV hal. 60, 64–65',
    thesisStatement:
      'Rata-rata nilai pretest sudah tinggi (81,11) dan 23 peserta didik (85,19%) telah mencapai KKM 75 sebelum menggunakan METABODY sehingga ruang peningkatan terbatas (efek plafon).',
    examinerAttack:
      'Nilai pretest rata-rata 81,11 sudah tinggi sekali dan 3 siswa sudah dapat 100. Apakah siswa memang sudah belajar materi ini sebelumnya sehingga N-Gain hanya 0,52?',
    academicDefense:
      'Kondisi awal yang tinggi justru menjelaskan mengapa peningkatan mentah (+8,89 poin) dan N-Gain (0,52) berada pada kategori sedang meski effect size r mencapai 0,61 (besar). Tiga siswa yang sudah mendapat 100 dikeluarkan dari analisis statistik (n = 24) agar tidak memunculkan pembagian nol dan bias. Meskipun ruang peningkatan sempit, ketuntasan KKM tetap naik dari 85,19% menjadi 96,30% dan 23 dari 24 siswa yang punya ruang peningkatan mengalami kenaikan skor.',
    futureSolution:
      'Menguji media sebelum materi diajarkan di kelas atau menggunakan instrumen yang mencakup variasi soal penalaran lebih mendalam agar efek plafon berkurang.',
  },
];
