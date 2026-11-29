import { ExamQuestion, IntrinsicElement, StemPillarInfo, StoryScene } from '../types/game';

export const STEM_PILLARS: StemPillarInfo[] = [
  {
    id: 'Science',
    code: 'S',
    title: 'Science (Sains)',
    subtitle: 'Optik & Fenomena Alam',
    description: 'Menjelaskan fenomena fisika cahaya senja, pembiasan lensa kristal (Hukum Snellius), serta hukum alam yang membangun latar cerita secara realistis.',
    narrativeRole: 'Menguatkan deskripsi Latar Waktu, Latar Suasana, dan ketepatan bukti ilmiah di dalam cerita.',
    accentClass: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10',
  },
  {
    id: 'Technology',
    code: 'T',
    title: 'Technology (Teknologi)',
    subtitle: 'Kriptografi Biner & Logika',
    description: 'Memanfaatkan sistem bilangan biner (0 & 1), gerbang logika, dan pemindaian digital untuk memecahkan sandi peta cetak biru dalam alur investigasi.',
    narrativeRole: 'Menggambarkan Penokohan yang analitis dan sistematis melalui pemecahan kode digital.',
    accentClass: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
  },
  {
    id: 'Engineering',
    code: 'E',
    title: 'Engineering (Rekayasa)',
    subtitle: 'Mekanika Roda Gigi & Torsi',
    description: 'Merancang mekanisme tuas, momen gaya (torsi), dan rasio roda gigi untuk membuka gerbang ruang arsip saat ketegangan konflik memuncak.',
    narrativeRole: 'Menjadi titik balik pada tahapan Alur (Komplikasi) serta penyelesaian tantangan fisik tokoh.',
    accentClass: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  },
  {
    id: 'Mathematics',
    code: 'M',
    title: 'Mathematics (Matematika)',
    subtitle: 'Periode Pendulum & Grafik Proyeksi',
    description: 'Menghitung panjang tali dan periode osilasi pendulum jam saku, menentukan koordinat ruang, serta memproyeksikan pertumbuhan gerakan literasi.',
    narrativeRole: 'Menyokong ketepatan Tema, struktur kronologis Storyboard, dan perencanaan Amanat nyata.',
    accentClass: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  },
];

export const INTRINSIC_ELEMENTS: IntrinsicElement[] = [
  {
    id: 'tema',
    title: '1. Tema',
    badge: 'Gagasan Pokok',
    color: 'from-amber-500 to-orange-600',
    border: 'border-amber-400/40',
    definition: 'Ide pokok, gagasan utama, atau dasar cerita yang menjiwai keseluruhan isi teks narasi dari awal hingga akhir.',
    indicators: [
      'Dapat disimpulkan setelah membaca atau menyaksikan seluruh rangkaian peristiwa cerita.',
      'Bersifat umum dan abstrak (misalnya: pelestarian literasi, kejujuran, kerja sama ilmiah).',
      'Menjadi benang merah yang menghubungkan konflik hingga penyelesaian.',
    ],
    example: 'Dalam kisah "Misteri Jam Saku di Menara Perpustakaan Aincrad", temanya adalah pelestarian semangat literasi dan kolaborasi analisis sastra-STEM dalam memecahkan masalah.',
    stemConnection: {
      pillar: 'Mathematics',
      summary: 'Sebagaimana rumus yang merangkum pola data, Tema merangkum seluruh variabel peristiwa cerita menjadi satu gagasan inti.',
    },
  },
  {
    id: 'tokoh',
    title: '2. Tokoh',
    badge: 'Pelaku Cerita',
    color: 'from-cyan-500 to-blue-600',
    border: 'border-cyan-400/40',
    definition: 'Individu atau pelaku yang mengalami peristiwa dan menggerakkan alur dalam cerita narasi.',
    indicators: [
      'Tokoh Protagonis: Tokoh utama yang mendukung nilai kebaikan dan menjadi pusat simpati pembaca.',
      'Tokoh Antagonis: Tokoh penentang atau pemicu konflik terhadap tokoh utama.',
      'Tokoh Tritagonis: Tokoh penengah, pendamai, atau rekan kolaborasi yang menjembatani solusi.',
    ],
    example: 'Raka (protagonis yang teliti), Nadia (tritagonis yang cekatan membaca sandi teknologi), dan Pak Hendra (pembina yang menguji kesiapan tim).',
    stemConnection: {
      pillar: 'Technology',
      summary: 'Setiap tokoh memiliki peran fungsional seperti komponen dalam sistem teknologi yang saling terhubung agar misi berjalan.',
    },
  },
  {
    id: 'penokohan',
    title: '3. Penokohan (Perwatakan)',
    badge: 'Watak & Sifat',
    color: 'from-indigo-500 to-blue-700',
    border: 'border-indigo-400/40',
    definition: 'Cara pengarang menggambarkan dan mengembangkan watak, karakter, atau sifat setiap tokoh dalam cerita.',
    indicators: [
      'Teknik Analitik (Langsung): Pengarang menyebutkan sifat tokoh secara eksplisit dalam narasi.',
      'Teknik Dramatik (Tidak Langsung): Watak tergambar melalui dialog, tindakan, keputusan logis, dan interaksi dengan lingkungan.',
    ],
    example: 'Watak Raka yang tenang dan ilmiah tampak secara dramatik saat ia memilih mengatur sudut pembiasan cahaya daripada membongkar paksa jam saku.',
    stemConnection: {
      pillar: 'Technology',
      summary: 'Pengamatan perilaku tokoh mirip proses debugging algoritma: kita menyimpulkan karakter dari input keputusan dan output tindakannya.',
    },
  },
  {
    id: 'alur',
    title: '4. Alur (Plot)',
    badge: 'Rangkaian Peristiwa',
    color: 'from-emerald-500 to-teal-600',
    border: 'border-emerald-400/40',
    definition: 'Rangkaian peristiwa yang disusun berdasarkan hubungan sebab-akibat sehingga membentuk jalinan cerita yang utuh.',
    indicators: [
      'Tahapan Alur: 1) Orientasi (pengenalan), 2) Komplikasi (muncul hingga memuncaknya masalah), 3) Klimaks (puncak ketegangan), 4) Resolusi (penyelesaian).',
      'Jenis Alur: Alur Maju (progresif), Alur Mundur (flashback), dan Alur Campuran.',
    ],
    example: 'Cerita bergerak dalam alur maju dari pukul 16.30 WIB (Orientasi) menuju ujian mekanika gerbang arsip pukul 18.15 WIB (Komplikasi) hingga ikrar pagi (Resolusi).',
    stemConnection: {
      pillar: 'Engineering',
      summary: 'Alur sebab-akibat bekerja seperti diagram alir rekayasa (engineering flowchart): setiap tahap menjadi syarat mekanis bagi tahap berikutnya.',
    },
  },
  {
    id: 'latar',
    title: '5. Latar (Setting)',
    badge: 'Tempat, Waktu & Suasana',
    color: 'from-rose-500 to-pink-600',
    border: 'border-rose-400/40',
    definition: 'Keterangan mengenai ruang, waktu, dan kondisi emosional atau suasana terjadinya peristiwa dalam cerita.',
    indicators: [
      'Latar Tempat: Lokasi fisik kejadian (perpustakaan tua, lorong arsip, puncak menara).',
      'Latar Waktu: Kapan peristiwa terjadi (pukul 16.30 WIB senja, malam berkabut, pagi cerah).',
      'Latar Suasana: Nuansa batin atau situasi (misterius, tegang, haru, optimis).',
    ],
    example: 'Cahaya jingga pukul 16.30 WIB terjadi karena hamburan Rayleigh saat matahari rendah di ufuk, membangun latar waktu senja dan suasana misterius.',
    stemConnection: {
      pillar: 'Science',
      summary: 'Sains optik dan atmosfer menjelaskan mengapa cahaya senja berwarna jingga serta bagaimana pembiasan lensa memperkuat suasana cerita.',
    },
  },
  {
    id: 'sudut-pandang',
    title: '6. Sudut Pandang (POV)',
    badge: 'Posisi Pencerita',
    color: 'from-sky-500 to-cyan-600',
    border: 'border-sky-400/40',
    definition: 'Posisi atau kedudukan pengarang dalam membawakan kisah dan memandang peristiwa di dalam cerita.',
    indicators: [
      'Sudut Pandang Orang Pertama: Menggunakan kata ganti "aku" atau "saya" (Pelaku Utama atau Pelaku Sampingan).',
      'Sudut Pandang Orang Ketiga: Menggunakan nama tokoh atau kata ganti "ia/dia/mereka" (Serbatahu atau Pengamat).',
    ],
    example: 'Narator menyebut nama "Raka" dan mengetahui keraguan batin di dalam hatinya saat memutar tuas arsip—ciri Sudut Pandang Orang Ketiga Serbatahu.',
    stemConnection: {
      pillar: 'Science',
      summary: 'Seperti posisi pengamat atau koordinat kamera dalam fisika optik, sudut pandang menentukan data peristiwa apa saja yang tertangkap pembaca.',
    },
  },
  {
    id: 'gaya-bahasa',
    title: '7. Gaya Bahasa (Majas)',
    badge: 'Keindahan Diksi',
    color: 'from-violet-500 to-purple-600',
    border: 'border-violet-400/40',
    definition: 'Penggunaan ragam bahasa, pilihan kata (diksi), dan majas untuk menciptakan efek estetis serta menghidupkan suasana cerita.',
    indicators: [
      'Personifikasi: Mengumpamakan benda mati seolah bernyawa ("sinar senja menyelinap malu-malu").',
      'Simile/Asosiasi: Perbandingan langsung dengan kata bagaikan, seperti, laksana.',
      'Metafora & Hiperbola: Ungkapan kiasan dan penekanan emosi yang kuat.',
    ],
    example: 'Kalimat "Jarum jam berdetak seperti detak jantung waktu yang menuntut ketepatan" memadukan majas simile dengan konsep presisi fisika.',
    stemConnection: {
      pillar: 'Science',
      summary: 'Majas menerjemahkan fenomena fisis (cahaya, suara, gerak) menjadi citra rasa bahasa yang mudah dibayangkan oleh pembaca.',
    },
  },
  {
    id: 'amanat',
    title: '8. Amanat',
    badge: 'Pesan Moral',
    color: 'from-yellow-500 to-amber-600',
    border: 'border-yellow-400/40',
    definition: 'Pesan moral, nilai kebaikan, atau pelajaran hidup yang ingin disampaikan pengarang kepada pembaca melalui cerita.',
    indicators: [
      'Amanat Tersurat: Disampaikan secara langsung melalui nasihat tokoh atau kalimat narator.',
      'Amanat Tersirat: Disimpulkan sendiri oleh pembaca dari akibat perbuatan tokoh dan penyelesaian konflik.',
    ],
    example: 'Ketelitian ilmiah, kesabaran, dan kerja sama tim jauh lebih efektif menyelesaikan persoalan daripada sikap tergesa-gesa.',
    stemConnection: {
      pillar: 'STEM Synthesis',
      summary: 'Pesan moral diwujudkan dalam aksi nyata berbasis desain STEM, seperti merancang kampanye membaca terukur di lingkungan sekolah.',
    },
  },
];

export const STORY_SCENES: StoryScene[] = [
  {
    id: 1,
    sceneNumber: 'Floor 01 · Adegan 1/5',
    title: 'Senja di Perpustakaan Tua Aincrad',
    plotStage: 'Orientasi (Pengenalan)',
    intrinsicFocus: 'Latar & Sudut Pandang',
    stemFocus: {
      pillar: 'Science',
      title: 'Lab Optik: Pembiasan Cahaya Senja',
      concept: 'Hukum Snellius & Hamburan Cahaya',
      formulaOrPrinciple: 'n₁ · sin(θ₁) = n₂ · sin(θ₂)',
      taskDescription: 'Atur sudut datang cahaya senja dan indeks bias lensa kristal agar berkas cahaya tepat mengenai ukiran tersembunyi jam saku.',
    },
    settingInfo: {
      tempat: 'Perpustakaan Lama Akademi Aincrad',
      waktu: 'Pukul 16.30 WIB (Senja)',
      suasana: 'Hening, berdebu, dan penuh misteri',
    },
    narrativeText:
      'Jarum jam menara berdetak pelan menunjukkan pukul 16.30 WIB. Sinar mentari senja berwarna jingga menyelinap malu-malu di antara rak buku kayu tinggi di Perpustakaan Lama Akademi Aincrad. Raka bersama Nadia dan Pak Hendra sedang memeriksa arsip naskah klasik kelas IX. Tiba-tiba, cahaya jingga menembus kaca jendela dan terbiaskan oleh sebuah jam saku kristal berukir lambang kastil di meja arsip.',
    dialogues: [
      {
        speaker: 'Raka',
        role: 'Protagonis · Penyelidik',
        color: 'text-cyan-300',
        line: '"Lihat ini, Nadia! Cahaya senja yang masuk miring dibiaskan oleh lensa jam saku kristal 1985 sehingga memunculkan bayangan angka!"',
      },
      {
        speaker: 'Nadia',
        role: 'Tritagonis · Rekan Analis',
        color: 'text-rose-300',
        line: '"Hati-hati, Raka! Ruangan ini sunyi menjelang petang. Jangan menggeser lensa sebelum kita mengukur sudut pembiasan cahayanya."',
      },
      {
        speaker: 'Pak Hendra',
        role: 'Pembina Akademi',
        color: 'text-amber-300',
        line: '"Jam saku itu milik pendiri akademi literasi. Hanya sudut cahaya senja yang tepat yang dapat membaca sandi di baliknya."',
      },
    ],
    clues3D: [
      {
        id: 'clue_clock',
        name: 'Jam Dinding Menara (16.30 WIB)',
        hint: 'Menunjukkan Latar Waktu senja menjelang sore berakhir.',
        stemFact: 'Sains: Pada pukul 16.30 WIB sudut matahari rendah, sehingga atmosfer menghamburkan cahaya biru dan meloloskan spektrum jingga-merah (Hamburan Rayleigh).',
        pos: [-3.2, 2.5, -2.5],
      },
      {
        id: 'clue_box',
        name: 'Jam Saku Kristal 1985',
        hint: 'Artefak pemicu cerita yang ditemukan Raka di meja arsip.',
        stemFact: 'Sains: Lensa kristal memiliki indeks bias n ≈ 1,50 yang membelokkan berkas cahaya sesuai Hukum Snellius.',
        pos: [0, 1.15, 0.4],
      },
      {
        id: 'clue_window',
        name: 'Cahaya Jendela Katedral Senja',
        hint: 'Menciptakan Latar Suasana klasik, sunyi, dan penuh misteri.',
        stemFact: 'Sains: Panjang gelombang cahaya jingga (≈ 610 nm) masuk menembus celah jendela dan menerangi partikel debu ruang.',
        pos: [3.4, 2.2, -2.2],
      },
    ],
    challenge: {
      instruction: 'Pindai Latar, Sudut Pandang, dan konsep Sains Optik pada Adegan 1!',
      questions: [
        {
          category: 'Unsur Intrinsik',
          q: 'Berdasarkan narasi dan dialog Adegan 1, manakah kombinasi Latar Tempat, Latar Waktu, dan Latar Suasana yang paling tepat?',
          options: [
            'Ruang Arsip Bawah Tanah – Malam hari – Mencekam dan panik',
            'Perpustakaan Lama Akademi Aincrad – Pukul 16.30 WIB (Senja) – Hening dan penuh misteri',
            'Alun-Alun Utama – Pagi hari cerah – Ramai dan meriah',
            'Menara Jam Utama – Tengah malam – Gaduh dan menegangkan',
          ],
          correct: 1,
          explanation: 'Tepat! Narasi menyebutkan lokasi "Perpustakaan Lama Akademi Aincrad", waktu "pukul 16.30 WIB" dengan sinar senja jingga, dan suasana hening yang misterius.',
          hint: 'Perhatikan petunjuk jam menara 16.30 WIB dan cahaya jendela senja pada ruang 3D.',
        },
        {
          category: 'Integrasi STEM',
          q: 'Dalam narasi, cahaya senja jingga membias melalui lensa kristal jam saku. Selain menguatkan Latar Waktu senja, konsep Science (Fisika Optik) yang menjelaskan fenomena pembelokan berkas cahaya saat melewati medium kaca kristal adalah...',
          options: [
            'Hukum Archimedes tentang gaya apung benda cair',
            'Hukum Snellius tentang pembiasan cahaya (refraksi) akibat perbedaan indeks bias medium',
            'Hukum Pascal tentang tekanan fluida tertutup',
            'Hukum Ohm tentang hambatan arus listrik',
          ],
          correct: 1,
          explanation: 'Akurat! Pembiasan cahaya (refraksi) terjadi karena perubahan cepat rambat cahaya dari udara (n₁ = 1,00) ke lensa kristal (n₂ ≈ 1,50) sesuai Hukum Snellius.',
          hint: 'Uji coba Lab Optik pada tab kiri/atas untuk melihat hukum pembiasan cahaya pada lensa!',
        },
      ],
    },
  },
  {
    id: 2,
    sceneNumber: 'Floor 02 · Adegan 2/5',
    title: 'Kode Rahasia di Balik Peta Aincrad',
    plotStage: 'Awal Konflik (Inciting Incident)',
    intrinsicFocus: 'Tokoh & Penokohan',
    stemFocus: {
      pillar: 'Technology',
      title: 'Dekoder Sinyal Biner & Peta Digital',
      concept: 'Sistem Bilangan Biner (Base-2) & Logika',
      formulaOrPrinciple: 'Desimal = Σ (bitᵢ × 2ⁱ)',
      taskDescription: 'Terjemahkan sinyal lampu sandi pada cetak biru menara menggunakan sakelar 4-bit biner untuk menemukan nomor ruangan arsip.',
    },
    settingInfo: {
      tempat: 'Meja Strategi Perpustakaan',
      waktu: 'Pukul 17.00 WIB',
      suasana: 'Serius dan penuh konsentrasi',
    },
    narrativeText:
      'Di meja strategi perpustakaan, Raka mengamati pola titik-garis pada tutup jam saku dengan penuh ketelitian tanpa tergesa-gesa. Nadia membentangkan cetak biru menara Aincrad dan menyalakan perangkat pemindai portabelnya untuk menerjemahkan kode biner menjadi koordinat ruangan. Pak Hendra mengawasi sambil menguji ketangguhan kerja sama mereka.',
    dialogues: [
      {
        speaker: 'Raka',
        role: 'Teliti & Tenang',
        color: 'text-cyan-300',
        line: '"Kita tidak boleh membuka segel ini secara paksa. Jika ukiran titik biner tergores, alamat ruangan akan hilang."',
      },
      {
        speaker: 'Nadia',
        role: 'Cerdas & Cekatan',
        color: 'text-rose-300',
        line: '"Berhasil, Raka! Pola biner 1-0-1-1 pada jam saku bernilai 11, tepat merujuk ke Ruang Arsip Rahasia sektor 11 di lantai tiga!"',
      },
      {
        speaker: 'Pak Hendra',
        role: 'Tegas & Bijaksana',
        color: 'text-amber-300',
        line: '"Ketelitian dan kecakapan teknologi kalian mengagumkan. Bersiaplah, lorong menuju lantai tiga memiliki mekanisme kunci fisik."',
      },
    ],
    clues3D: [
      {
        id: 'clue_ruler',
        name: 'Sarung Tangan & Alat Ukur Raka',
        hint: 'Bukti dramatik ketenangan Raka yang menolak tindakan gegabah.',
        stemFact: 'Teknologi: Pengukuran presisi mencegah kerusakan artefak selama proses digitalisasi data sejarah.',
        pos: [-1.8, 1.2, 0.6],
      },
      {
        id: 'clue_map',
        name: 'Peta Cetak Biru Menara 1985',
        hint: 'Menunjukkan kecerdasan Nadia dalam memetakan koordinat simbol.',
        stemFact: 'Teknologi: Pemetaan spasial digital mengubah kode biner menjadi koordinat lokasi yang terukur.',
        pos: [1.6, 1.15, 0.5],
      },
      {
        id: 'clue_symbol',
        name: 'Ukiran Bintang Biner (1011₂)',
        hint: 'Petunjuk menuju lokasi berikutnya: Ruang Arsip Sektor 11.',
        stemFact: 'Teknologi: Dalam komputer, 4 bit biner (1011₂) merepresentasikan (1×8) + (0×4) + (1×2) + (1×1) = 11.',
        pos: [0, 1.3, -0.3],
      },
    ],
    challenge: {
      instruction: 'Identifikasi Tokoh, Penokohan, dan konsep Teknologi Biner pada Adegan 2!',
      questions: [
        {
          category: 'Unsur Intrinsik',
          q: 'Watak tokoh Raka yang teliti, sabar, dan penuh perhitungan digambarkan pengarang melalui teknik...',
          options: [
            'Analitik langsung oleh penulis tanpa dialog',
            'Dramatik melalui dialog dan keputusan Raka yang menolak merusak segel demi menjaga keutuhan kode',
            'Latar tempat meja strategi yang luas',
            'Konflik fisik antar-tokoh di halaman sekolah',
          ],
          correct: 1,
          explanation: 'Benar! Teknik dramatik menggambarkan watak tokoh secara tidak langsung melalui ucapan, pilihan sikap, dan tindakan tokoh.',
          hint: 'Ingat perbedaan teknik analitik (disebutkan langsung) dan dramatik (ditunjukkan lewat tindakan/ucapan).',
        },
        {
          category: 'Integrasi STEM',
          q: 'Nadia menafsirkan kode biner "1011₂" pada tutup jam saku untuk menemukan ruang arsip nomor 11. Sifat penokohan Nadia yang cermat tampak dalam penerapan pilar Technology tersebut karena...',
          options: [
            'Ia menebak nomor ruangan secara acak tanpa memeriksa data',
            'Ia mengonversi sistem bilangan basis-2 (1×8 + 0×4 + 1×2 + 1×1 = 11) secara logis dan akurat',
            'Ia mengabaikan peta cetak biru dan langsung berlari ke atap',
            'Ia mematahkan jarum jam agar angka 11 terlihat',
          ],
          correct: 1,
          explanation: 'Tepat! Dalam ilmu komputer (Technology), 1011₂ = 8 + 0 + 2 + 1 = 11, mencerminkan watak Nadia yang logis dan teliti.',
          hint: 'Coba konversi 4-bit biner pada Lab Teknologi di sebelah kiri!',
        },
      ],
    },
  },
  {
    id: 3,
    sceneNumber: 'Floor 03 · Adegan 3/5',
    title: 'Ujian di Lorong Ruang Arsip',
    plotStage: 'Komplikasi (Peningkatan Konflik)',
    intrinsicFocus: 'Alur (Komplikasi) & Konflik Batin',
    stemFocus: {
      pillar: 'Engineering',
      title: 'Simulator Mekanika Torsi & Roda Gigi',
      concept: 'Momen Gaya (Torsi) & Keuntungan Mekanis Roda Gigi',
      formulaOrPrinciple: 'τ = F · d   |   i = Z₂ / Z₁',
      taskDescription: 'Atur panjang lengan tuas dan perbandingan jumlah gigi roda penggerak agar torsi melampaui batas buka gerbang arsip (≥ 120 N·m).',
    },
    settingInfo: {
      tempat: 'Lorong Ruang Arsip Sektor 11',
      waktu: 'Pukul 18.15 WIB (Malam Berkabut)',
      suasana: 'Tegang, sunyi, dan menguji mental',
    },
    narrativeText:
      'Kabut malam mulai menyelimuti balkon luar menara saat lampu lorong berkedip-kedip redup. Di depan gerbang Ruang Arsip Rahasia, muncul kunci mekanis roda gigi dan tuas pengungkit yang membutuhkan torsi seimbang agar selot baja terbuka tanpa macet. Raka sempat dilanda keraguan batin karena waktu hampir habis, namun Nadia menguatkan semangatnya.',
    dialogues: [
      {
        speaker: 'Raka',
        role: 'Bimbang namun Bertanggung Jawab',
        color: 'text-cyan-300',
        line: '"Tinggal satu kesempatan memutar tuas mekanis ini. Dalam hati aku khawatir jika hitunganku meleset dan gerbang terkunci..."',
      },
      {
        speaker: 'Nadia',
        role: 'Optimis & Mendukung',
        color: 'text-rose-300',
        line: '"Percayalah pada analisis kita, Raka! Perbesar lengan tuas dan pilih roda gigi rasio tepat agar gayanya cukup ringan namun torsinya kuat!"',
      },
      {
        speaker: 'Pak Hendra',
        role: 'Penguji',
        color: 'text-amber-300',
        line: '"Ingatlah prinsip sebab-akibat alur dan prinsip mekanika teknik: setiap gaya dan posisi menentukan hasil akhir."',
      },
    ],
    clues3D: [
      {
        id: 'clue_lamp',
        name: 'Kristal Penerang Berkedip',
        hint: 'Memperkuat Latar Suasana tegang pada tahap Komplikasi alur.',
        stemFact: 'Rekayasa: Fluktuasi tegangan pada rangkaian seri memicu lampu berkedip, menambah ketegangan adegan.',
        pos: [0, 3.1, -1.5],
      },
      {
        id: 'clue_note',
        name: 'Panel Tiga Tuas & Roda Gigi',
        hint: 'Petunjuk urutan alur maju sekaligus sistem mekanis pembuka gerbang.',
        stemFact: 'Rekayasa: Memperpanjang lengan momen (d) menghasilkan torsi τ = F × d lebih besar dengan gaya otot yang sama.',
        pos: [2.2, 1.4, -0.8],
      },
      {
        id: 'clue_rain',
        name: 'Jendela Kabut Malam',
        hint: 'Menandai perubahan Latar Waktu menuju malam hari.',
        stemFact: 'Sains & Rekayasa: Penurunan suhu malam membentuk kondensasi kabut di luar dinding menara.',
        pos: [-2.8, 2.0, -1.8],
      },
    ],
    challenge: {
      instruction: 'Analisis tahapan Alur (Komplikasi), Konflik Batin, dan konsep Engineering pada Adegan 3!',
      questions: [
        {
          category: 'Unsur Intrinsik',
          q: 'Meningkatnya ketegangan di depan gerbang Ruang Arsip saat lampu berkedip dan Raka dilanda rasa cemas karena waktu hampir habis termasuk struktur alur bagian...',
          options: [
            'Orientasi (Pengenalan latar)',
            'Komplikasi (Muncul dan meningkatnya masalah/ketegangan)',
            'Resolusi (Penyelesaian akhir)',
            'Koda (Penutup)',
          ],
          correct: 1,
          explanation: 'Sangat tepat! Tahap komplikasi ditandai dengan memuncaknya rintangan dan konflik batin yang menguji ketangguhan tokoh.',
          hint: 'Tahap alur ketika masalah semakin rumit dan ketegangan memuncak disebut...',
        },
        {
          category: 'Integrasi STEM',
          q: 'Dalam desain Engineering pintu gerbang arsip, jika gaya dorong Raka tetap (F = 50 N) dan gerbang membutuhkan torsi minimal 100 N·m untuk terbuka, panjang lengan tuas (d) minimal yang harus dipilih tim adalah...',
          options: [
            '0,5 meter karena torsi = F / d',
            '1,0 meter karena torsi = F + d',
            '2,0 meter karena τ = F × d = 50 N × 2,0 m = 100 N·m',
            '5,0 meter karena semua tuas harus sepanjang mungkin',
          ],
          correct: 2,
          explanation: 'Brilian! Berdasarkan rumus momen gaya τ = F × d, untuk F = 50 N dan τ = 100 N·m diperlukan lengan momen d = 100 / 50 = 2,0 meter.',
          hint: 'Gunakan rumus Torsi τ = F × d pada Lab Engineering di adegan ini!',
        },
      ],
    },
  },
  {
    id: 4,
    sceneNumber: 'Floor 04 · Adegan 4/5',
    title: 'Kebenaran di Menara Jam Kristal',
    plotStage: 'Klimaks (Puncak Cerita)',
    intrinsicFocus: 'Tema & Bukti Tekstual',
    stemFocus: {
      pillar: 'Mathematics',
      title: 'Kalibrasi Pendulum & Koordinat Hologram',
      concept: 'Periode Ayunan Pendulum Sederhana',
      formulaOrPrinciple: 'T = 2π · √(L / g)',
      taskDescription: 'Hitung dan atur panjang tali pendulum jam kristal (L) pada gravitasi g = 9,8 m/s² agar periode ayunannya tepat T = 2,0 detik sehingga hologram Kitab Sejarah aktif.',
    },
    settingInfo: {
      tempat: 'Puncak Menara Jam Kristal',
      waktu: 'Pukul 18.45 WIB',
      suasana: 'Khidmat, menakjubkan, dan mengharukan',
    },
    narrativeText:
      'Gerbang Ruang Arsip terbuka lebar menuju Puncak Menara Jam Kristal. Ketika jam saku diletakkan di altar tengah dan ayunan pendulumnya dikalibrasi tepat pada periode 2 detik, cahaya biru keemasan memancar dan memproyeksikan hologram Kitab Sejarah Literasi Aincrad 1985. Di dalamnya tersimpan kisah siswa angkatan pertama yang bergotong royong membangun perpustakaan.',
    dialogues: [
      {
        speaker: 'Raka',
        role: 'Terharu',
        color: 'text-cyan-300',
        line: '"Jadi inilah harta karun sesungguhnya—bukan senjata, melainkan warisan ilmu, ketekunan berpikir ilmiah, dan semangat membaca!"',
      },
      {
        speaker: 'Nadia',
        role: 'Terinspirasi',
        color: 'text-rose-300',
        line: '"Baca prasasti cahayanya, Raka: \'Ilmu, nalar kritis, dan literasi adalah cahaya sejati yang menerangi masa depan generasi penerus.\'"',
      },
      {
        speaker: 'Pak Hendra',
        role: 'Bangga',
        color: 'text-amber-300',
        line: '"Kalian telah mencapai puncak menara dengan memadukan kepekaan bahasa dan ketepatan perhitungan."',
      },
    ],
    clues3D: [
      {
        id: 'clue_key',
        name: 'Altar Pendulum Jam Saku',
        hint: 'Pusat pembuka hologram kitab sejarah di puncak menara.',
        stemFact: 'Matematika: Panjang tali L ≈ 1,0 meter menghasilkan periode T = 2π√(1/9,8) ≈ 2,01 detik untuk jam detik standar.',
        pos: [-2.4, 1.9, -1.6],
      },
      {
        id: 'clue_journal',
        name: 'Kitab Hologram Literasi 1985',
        hint: 'Bukti utama Tema cerita: pelestarian budaya literasi dan ilmu pengetahuan.',
        stemFact: 'Matematika & Data: Buku arsip mencatat statistik peningkatan daya baca siswa dari tahun 1985 hingga kini.',
        pos: [0, 1.25, 0.3],
      },
      {
        id: 'clue_photo',
        name: 'Arsip Perjuangan Siswa Pendiri',
        hint: 'Menunjukkan gotong royong membangun perpustakaan sekolah.',
        stemFact: 'Kolaborasi STEM & Sosial: Setiap siswa menyumbang sumber daya secara terencana untuk tujuan bersama.',
        pos: [1.8, 1.2, 0.5],
      },
    ],
    challenge: {
      instruction: 'Tentukan Tema cerita, bukti tekstual, dan kalkulasi Matematika pada puncak cerita (Klimaks) ini!',
      questions: [
        {
          category: 'Unsur Intrinsik',
          q: 'Berdasarkan puncak peristiwa terbukanya hologram Kitab Sejarah pada Adegan 4, apakah Tema utama dari keseluruhan cerita?',
          options: [
            'Perburuan senjata terkuat di ruang bawah tanah',
            'Pelestarian semangat literasi, ilmu pengetahuan, dan kerja sama dalam memecahkan masalah',
            'Persaingan individu demi mengalahkan teman sekelas',
            'Misteri kerusakan mesin jam dinding biasa',
          ],
          correct: 1,
          explanation: 'Sempurna! Tema adalah gagasan pokok yang menjiwai seluruh cerita: terungkapnya warisan literasi 1985 melalui nalar ilmiah dan kerja sama.',
          hint: 'Perhatikan isi kitab hologram yang muncul saat klimaks cerita.',
        },
        {
          category: 'Integrasi STEM',
          q: 'Dalam Lab Matematika Adegan 4, periode ayunan pendulum jam memenuhi T = 2π√(L/g). Jika panjang tali L diperpanjang menjadi 4 kali lipat dari semula, maka periode ayunan (T) akan berubah menjadi...',
          options: [
            'Setengah kali semula (½T)',
            'Tetap sama karena massa bandul tidak berubah',
            'Dua kali lebih lambat/besar (2T) karena √4 = 2',
            'Empat kali lebih besar (4T)',
          ],
          correct: 2,
          explanation: 'Tepat sekali! Karena T berbanding lurus dengan √L, memperbesar L menjadi 4× akan membuat T menjadi √4 = 2 kali lipat.',
          hint: 'Uji langsung penggeser Panjang Tali L pada Lab Matematika di Adegan 4!',
        },
      ],
    },
  },
  {
    id: 5,
    sceneNumber: 'Floor 05 · Adegan 5/5',
    title: 'Ikrar di Alun-Alun Akademi',
    plotStage: 'Resolusi (Penyelesaian)',
    intrinsicFocus: 'Amanat (Pesan Moral)',
    stemFocus: {
      pillar: 'STEM Synthesis',
      title: 'Perencanaan Proyek Literasi Berbasis Data',
      concept: 'Proyeksi Pertumbuhan & Desain Solusi Nyata',
      formulaOrPrinciple: 'Total Halaman = Siswa × Menit/Hari × Hari × Kecepatan Baca',
      taskDescription: 'Rancang target gerakan "Satu Hari Satu Bab" dengan mengatur jumlah siswa peserta dan durasi baca harian untuk melihat proyeksi dampak literasi sekolah.',
    },
    settingInfo: {
      tempat: 'Alun-Alun Utama Akademi Aincrad',
      waktu: 'Pukul 07.30 WIB (Pagi Cerah)',
      suasana: 'Cerah, penuh harapan, dan membanggakan',
    },
    narrativeText:
      'Keesokan paginya, langit biru cerah menaungi Alun-Alun Utama Akademi Aincrad. Di hadapan seluruh siswa kelas IX, Raka dan Nadia menyerahkan Kitab Sejarah Literasi 1985 untuk diabadikan. Mereka tidak hanya mengajak teman-teman membaca, tetapi juga merancang target terukur gerakan "Satu Hari Satu Bab" agar budaya baca terus bertumbuh.',
    dialogues: [
      {
        speaker: 'Pak Hendra',
        role: 'Apresiasi',
        color: 'text-amber-300',
        line: '"Selamat atas keberhasilan misi kalian! Ketelitian sastra dan ketajaman nalar STEM menjadi bekal berharga menghadapi masa depan."',
      },
      {
        speaker: 'Raka',
        role: 'Bertekad',
        color: 'text-cyan-300',
        line: '"Kami belajar bahwa sikap tergesa-gesa membawa kegagalan, sedangkan kesabaran, kerja sama, dan metode terukur membuka setiap pintu."',
      },
      {
        speaker: 'Nadia',
        role: 'Optimis',
        color: 'text-rose-300',
        line: '"Dengan target 15 menit membaca setiap hari oleh 30 siswa saja, dalam sebulan kita menuntaskan ribuan halaman pengetahuan!"',
      },
    ],
    clues3D: [
      {
        id: 'clue_trophy',
        name: 'Monumen Kehormatan Literasi',
        hint: 'Simbol penyelesaian konflik (Resolusi) yang harmonis.',
        stemFact: 'STEM Synthesis: Mengubah pesan moral cerita menjadi rancangan program sekolah yang terukur.',
        pos: [0, 1.4, -0.4],
      },
      {
        id: 'clue_books',
        name: 'Kristal Gerakan Satu Hari Satu Bab',
        hint: 'Wujud nyata penerapan amanat cerita di kehidupan sekolah.',
        stemFact: 'Matematika Terapan: Konsistensi 15 menit/hari menghasilkan akumulasi eksponensial dalam 30 hari.',
        pos: [-2.2, 1.2, 0.4],
      },
      {
        id: 'clue_sun',
        name: 'Langit Pagi Aincrad Cerah',
        hint: 'Kontras dengan malam berkabut sebelumnya, menandai resolusi sukses.',
        stemFact: 'Sains: Sudut matahari pagi yang mulai naik memberi pencahayaan spektrum penuh yang cerah dan menyegarkan.',
        pos: [2.5, 2.8, -2.0],
      },
    ],
    challenge: {
      instruction: 'Simpulkan Amanat cerita dan terapkan perancangan solusi STEM pada tahap Resolusi!',
      questions: [
        {
          category: 'Unsur Intrinsik',
          q: 'Amanat utama yang dapat dipetik siswa SMP kelas IX dari keseluruhan kisah tersebut adalah...',
          options: [
            'Kecepatan tanpa ketelitian adalah cara terbaik menyelesaikan masalah',
            'Ketelitian, kesabaran, nalar kritis, dan kerja sama tim jauh lebih bermakna daripada sikap tergesa-gesa',
            'Warisan sejarah sebaiknya disembunyikan tanpa dibagikan kepada siapa pun',
            'Bekerja sendiri selalu lebih unggul dibandingkan berkolaborasi',
          ],
          correct: 1,
          explanation: 'Luar biasa! Amanat cerita tercermin jelas dari refleksi Raka dan Pak Hendra tentang nilai kesabaran, ketelitian, dan kolaborasi.',
          hint: 'Perhatikan nasihat yang diucapkan Raka dan Pak Hendra di Alun-Alun Akademi.',
        },
        {
          category: 'Integrasi STEM',
          q: 'Untuk mewujudkan amanat gerakan membaca secara terukur (STEM Synthesis), jika 30 siswa kelas IX konsisten membaca selama 15 menit/hari (rata-rata 1 halaman per menit) selama 20 hari efektif, total halaman pengetahuan yang dibaca seluruh kelas adalah...',
          options: [
            '450 halaman',
            '600 halaman',
            '9.000 halaman',
            '12.000 halaman',
          ],
          correct: 2,
          explanation: 'Tepat! 30 siswa × 15 halaman/hari × 20 hari = 9.000 halaman. Pendekatan STEM mengubah amanat abstrak menjadi rencana nyata yang terukur!',
          hint: 'Hitung perkalian: Jumlah Siswa × Halaman/Hari × Jumlah Hari menggunakan Kalkulator Proyek Literasi!',
        },
      ],
    },
  },
];

export const FINAL_EXAM_QUESTIONS: ExamQuestion[] = [
  {
    element: 'Tema',
    question:
      'Sebuah cerpen mengisahkan perjuangan seorang siswi SMP dari keluarga sederhana yang menyisihkan uang sakunya untuk membeli buku bekas dan mendirikan sudut baca di kampungnya hingga anak-anak sekitar gemar membaca. Tema yang paling tepat untuk cerita tersebut adalah...',
    options: [
      'Keindahan alam pedesaan pada waktu pagi hari',
      'Kepedulian sosial dan perjuangan menumbuhkan minat baca',
      'Persaingan meraih peringkat pertama di sekolah',
      'Kesulitan ekonomi yang membuat seseorang putus asa',
    ],
    correct: 1,
    explanation: 'Tema merupakan gagasan pokok yang menjiwai seluruh cerita, yakni kepedulian dan perjuangan menumbuhkan budaya literasi.',
  },
  {
    element: 'Tokoh',
    question:
      'Dalam cerita "Misteri Jam Saku di Menara Perpustakaan Aincrad", Raka berperan sebagai tokoh utama yang bijaksana dan menjadi pusat simpati pembaca, sedangkan Nadia berperan sebagai rekan analis yang membantu memecahkan teka-teki sandi. Berdasarkan perannya, Nadia disebut tokoh...',
    options: ['Protagonis', 'Antagonis', 'Tritagonis', 'Figuran'],
    correct: 2,
    explanation: 'Tokoh tritagonis adalah tokoh pendamping atau penengah yang membantu menjembatani dan menyelesaikan persoalan tokoh utama.',
  },
  {
    element: 'Penokohan',
    question:
      'Bacalah kutipan berikut: "Tanpa banyak bicara, Nadia segera memeriksa urutan logika pada peta digital, mencatat setiap angka dengan rapi, lalu menyerahkan hasilnya kepada Raka sambil tersenyum tenang." Teknik penggambaran watak Nadia tersebut adalah...',
    options: [
      'Teknik analitik karena sifat Nadia disebutkan secara langsung',
      'Teknik dramatik melalui tindakan dan perilaku tokoh',
      'Teknik dramatik melalui gambaran latar tempat laboratorium',
      'Teknik analitik melalui dialog antartokoh lain',
    ],
    correct: 1,
    explanation: 'Pengarang memperlihatkan watak teliti dan tenang melalui tindakan nyata Nadia tanpa menuliskannya secara eksplisit (teknik dramatik).',
  },
  {
    element: 'Alur',
    question:
      'Perhatikan urutan peristiwa: (1) Raka menemukan jam saku kristal di perpustakaan senja. (2) Nadia menerjemahkan sandi biner menuju sektor 11. (3) Di depan gerbang arsip, Raka cemas memutar tuas torsi saat lampu berkedip. (4) Pendulum jam dikalibrasi sehingga hologram Kitab Sejarah 1985 terbuka. Tahapan klimaks ditunjukkan oleh nomor...',
    options: ['(1)', '(2)', '(3)', '(4)'],
    correct: 3,
    explanation: 'Nomor (4) adalah klimaks (puncak cerita), yakni momen puncak terungkapnya hologram Kitab Sejarah 1985 yang menjawab seluruh misteri.',
  },
  {
    element: 'Alur',
    question:
      'Sebuah novel dibuka dengan adegan seorang penulis terkenal sedang menerima penghargaan sastra, kemudian ia teringat masa kecilnya sepuluh tahun lalu saat pertama kali belajar menulis di buku tulis lusuh. Jenis alur yang digunakan pengarang adalah...',
    options: [
      'Alur maju (progresif)',
      'Alur mundur (sorot balik/flashback)',
      'Alur melingkar tanpa konflik',
      'Alur datar',
    ],
    correct: 1,
    explanation: 'Cerita bergerak dari masa kini kembali ke masa lalu (kenangan 10 tahun lalu), sehingga menggunakan alur mundur (flashback).',
  },
  {
    element: 'Latar',
    question:
      'Bacalah kutipan: "Suara detak jam dinding terdengar nyaring di ruang ujian yang sunyi. Keringat dingin membasahi pelipis Ardi saat melihat sisa waktu tinggal lima menit lagi." Latar suasana yang tergambar pada kutipan tersebut adalah...',
    options: [
      'Santai dan penuh kegembiraan',
      'Tegang dan penuh kecemasan',
      'Haru dan menyedihkan',
      'Ramai dan gaduh',
    ],
    correct: 1,
    explanation: 'Ungkapan "ruang ujian yang sunyi", "keringat dingin", dan "sisa waktu tinggal lima menit" membangun latar suasana yang tegang dan cemas.',
  },
  {
    element: 'Sudut Pandang',
    question:
      'Cermati kutipan: "Aku berdiri mematung di depan gerbang ruang arsip. Dalam hati, aku bertanya-tanya apakah perhitungan sudut cahaya yang kulakukan tadi sudah benar." Sudut pandang yang digunakan adalah...',
    options: [
      'Orang pertama pelaku utama',
      'Orang pertama pelaku sampingan',
      'Orang ketiga serbatahu',
      'Orang ketiga pengamat',
    ],
    correct: 0,
    explanation: 'Penggunaan kata ganti "aku" yang mengalami langsung peristiwa dan gejolak batin merupakan ciri sudut pandang orang pertama pelaku utama.',
  },
  {
    element: 'Gaya Bahasa',
    question:
      'Perhatikan kalimat: "Angin malam berbisik lirih di sela-sela dedaunan bambu, seolah ikut merasakan kesedihan yang menyelimuti hati Tari." Majas yang dominan dalam kalimat tersebut adalah...',
    options: ['Personifikasi', 'Metafora', 'Hiperbola', 'Ironi'],
    correct: 0,
    explanation: 'Benda mati ("angin malam") diberi sifat layaknya manusia ("berbisik lirih" dan "merasakan kesedihan"), yang merupakan ciri majas personifikasi.',
  },
  {
    element: 'Latar',
    stemTag: 'Science',
    question:
      '[Integrasi STEM - Science] Dalam cerita fiksi ilmiah, pengarang melukiskan latar waktu senja dengan cahaya jingga yang membias menembus prisma kaca jendela. Secara ilmiah, pembiasan berkas cahaya yang berubah arah ketika melewati medium kaca berbeda kerapatan dijelaskan oleh...',
    options: [
      'Hukum Kekekalan Energi Mekanik',
      'Hukum Snellius tentang Pembiasan Cahaya (Refraksi)',
      'Hukum Newton tentang Gravitasi Universal',
      'Prinsip Bernouli pada aliran fluida',
    ],
    correct: 1,
    explanation: 'Pembiasan (refraksi) gelombang cahaya antar medium dengan indeks bias berbeda mengikuti Hukum Snellius: n₁ sin θ₁ = n₂ sin θ₂.',
  },
  {
    element: 'Penokohan',
    stemTag: 'Technology',
    question:
      '[Integrasi STEM - Technology] Tokoh penemu dalam sebuah cerita anak memecahkan sandi darurat perangkat komunikasi menggunakan bilangan biner "1101₂". Nilai bilangan desimal dari sandi biner tersebut adalah...',
    options: ['11', '12', '13', '14'],
    correct: 2,
    explanation: '1101₂ = (1×8) + (1×4) + (0×2) + (1×1) = 8 + 4 + 0 + 1 = 13.',
  },
  {
    element: 'Alur',
    stemTag: 'Engineering',
    question:
      '[Integrasi STEM - Engineering] Pada puncak komplikasi cerita petualangan, para tokoh harus membuka pintu besi macet dengan tuas pengungkit. Jika mereka memperpanjang lengan tuas dari 1 m menjadi 2,5 m dengan gaya dorong yang sama (60 N), maka besar torsi yang dihasilkan meningkat dari 60 N·m menjadi...',
    options: ['85 N·m', '120 N·m', '150 N·m', '180 N·m'],
    correct: 2,
    explanation: 'Berdasarkan rumus torsi τ = F × d, maka τ = 60 N × 2,5 m = 150 N·m. Rekayasa lengan tuas memperbesar keuntungan mekanis!',
  },
  {
    element: 'Amanat',
    stemTag: 'Mathematics',
    question:
      '[Integrasi STEM - Mathematics] Sebagai penerapan amanat cerita tentang gerakan hemat energi dan literasi, sebuah kelas beranggotakan 25 siswa berkomitmen membaca buku cetak 20 menit setiap hari tanpa gawai. Berapa total jam waktu membaca yang terkumpul oleh kelas tersebut dalam 12 hari?',
    options: ['60 jam', '100 jam', '150 jam', '200 jam'],
    correct: 1,
    explanation: '25 siswa × 20 menit/hari × 12 hari = 6.000 menit = 6.000 / 60 = 100 jam membaca bersama!',
  },
];
