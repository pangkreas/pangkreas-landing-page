import type { TranslationSchema } from './types'

export const id: TranslationSchema = {
    nav: {
      home: 'Beranda',
      services: 'Layanan',
      about: 'Tentang',
      blog: 'Blog',
      contact: 'Kontak',
    },
    hero: {
      brandKicker: 'PANGKREAS',
      headline: 'Teknologi yang bekerja.',
      supportingCopy:
        'Konektivitas, perangkat, infrastruktur, perangkat lunak, media, dan riset — dibangun berdasarkan kebutuhan praktis.',
      exploreCta: 'Jelajahi layanan kami',
      talkCta: 'Diskusikan kebutuhan Anda',
      photoAlt:
        'Meja kerja teknisi dengan laptop, alat uji diagnostik, dan perkakas elektronik praktis',
    },
    whatWeDo: {
      kicker: 'Kapabilitas',
      title: 'Apa yang kami lakukan',
      subtitle: 'Enam unit bisnis yang terhubung untuk kebutuhan praktis.',
      exploreUnit: 'Buka halaman',
      units: {
        connectivity: {
          id: 'connectivity',
          name: 'Connectivity',
          category: 'Konektivitas & Perangkat',
          shortDesc: 'Pulsa, data, top-up, dan layanan konektivitas digital lainnya.',
          summary:
            'Akses konektivitas digital harian yang andal untuk individu maupun operasional bisnis lintas operator.',
          keyCapabilities: [
            'Distribusi pulsa & top-up harian',
            'Paket data lintas operator',
            'API distribusi digital',
            'Pemenuhan berkala & skala besar',
          ],
          typicalEngagement: 'Pengguna langsung, usaha kecil, dan mitra ritel.',
          operatingFocus: 'Transaksi cepat dengan keandalan jaringan utama.',
        },
        'device-center': {
          id: 'device-center',
          name: 'Device Center',
          category: 'Konektivitas & Perangkat',
          shortDesc:
            'Jual, beli, servis, dan pemeliharaan laptop, PC, perangkat jaringan, serta perangkat lainnya.',
          summary:
            'Pengelolaan siklus hidup perangkat keras: diagnosa, reparasi tingkat komponen, refurbish, dan pengadaan unit.',
          keyCapabilities: [
            'Diagnosa & reparasi motherboard',
            'Jual-beli & refurbish terverifikasi',
            'Pemeliharaan armada laptop & PC kantor',
            'Servis termal, layar, dan sirkuit daya',
          ],
          typicalEngagement: 'Individu, tim kreatif, dan perkantoran.',
          operatingFocus: 'Pengerjaan meja servis yang rapi dan suku cadang teruji.',
        },
        'digital-infrastructure': {
          id: 'digital-infrastructure',
          name: 'Digital Infrastructure',
          category: 'Infrastruktur & Software',
          shortDesc:
            'Infrastruktur perangkat, infrastruktur telepon, jaringan, dan arah menuju Infrastructure as a Service.',
          summary:
            'Tulang punggung jaringan fisik dan komunikasi kantor — perkabelan terstruktur, VoIP, server lokal, hingga IaaS modular.',
          keyCapabilities: [
            'Perkabelan terstruktur & rak jaringan',
            'Sistem telepon kantor & VoIP',
            'Server lokal, firewall, dan switch',
            'Pengembangan menuju Infrastructure as a Service',
          ],
          typicalEngagement: 'Perkantoran, ruko komersial, dan fasilitas kerja.',
          operatingFocus: 'Topologi bersih, kabel teratur, dan stabilitas tinggi.',
        },
        'digital-media-agency': {
          id: 'digital-media-agency',
          name: 'Digital Media Agency',
          category: 'Media & Riset',
          shortDesc: 'Konten digital, produksi media, layanan kreatif, dan kehadiran digital.',
          summary:
            'Produksi konten digital, fotografi produk, video, serta tampilan visual yang jujur dan mudah dipahami.',
          keyCapabilities: [
            'Fotografi dokumentasi & produk',
            'Produksi video profil & penjelasan teknis',
            'Desain visual & identitas brand',
            'Pengelolaan kehadiran digital',
          ],
          typicalEngagement: 'Bisnis dan tim teknis yang butuh visual yang jelas.',
          operatingFocus: 'Estetika tenang dan dokumentasi autentik.',
        },
        'it-solutions': {
          id: 'it-solutions',
          name: 'IT Solutions',
          category: 'Infrastruktur & Software',
          shortDesc:
            'Pengembangan perangkat lunak dan solusi teknologi untuk bisnis serta organisasi.',
          summary:
            'Mitra teknologi konsultatif: memahami masalah terlebih dahulu sebelum merekomendasikan, membangun, atau merawat sistem.',
          keyCapabilities: [
            'Kajian alur kerja & hambatan operasional',
            'Integrasi antarsistem & pembaruan sistem lama',
            'Otomasi kerja & perkakas internal',
            'Aplikasi web khusus & dukungan berkelanjutan',
          ],
          typicalEngagement:
            'Bisnis dengan proses manual berlebih atau sistem yang tidak terhubung.',
          operatingFocus:
            'Pahami → Kaji → Rekomendasikan → Bangun → Dukung. Tanpa software yang tidak perlu.',
        },
        'research-lab': {
          id: 'research-lab',
          name: 'Research Lab',
          category: 'Media & Riset',
          shortDesc:
            'Riset, eksperimen, purwarupa, dan eksplorasi teknologi praktis yang berkembang.',
          summary:
            'Ruang eksperimen rekayasa untuk merakit purwarupa perangkat keras, uji sensor, dan mengevaluasi teknologi terapan.',
          keyCapabilities: [
            'Purwarupa mikrokontroler & sistem benam',
            'Integrasi sensor & telemetri',
            'Uji konektivitas & komputasi edge',
            'Studi kelayakan teknologi baru',
          ],
          typicalEngagement: 'Riset internal dan uji coba prototipe praktis.',
          operatingFocus: 'Purwarupa cepat dan pengujian langsung di meja kerja.',
        },
      },
    },
    itSolutionsSection: {
      kicker: 'Solusi TI',
      headline: 'Teknologi harus memecahkan masalah.',
      supportingCopy:
        'Kami membantu bisnis memahami kebutuhan teknologinya, memilih pendekatan yang tepat, dan mewujudkannya menjadi sistem yang praktis.',
      mindsetTitle: 'Kami mulai dengan: "Apa yang ingin Anda capai?"',
      mindsetDesc:
        'Jawabannya tidak selalu membuat perangkat lunak baru. Terkadang cukup merapikan sistem yang ada atau menghubungkan alat yang sudah dipakai.',
      problemTitle: 'Pertanyaan yang sering menjadi awal diskusi',
      commonHurdle: 'Situasi umum',
      ourApproach: 'Pendekatan kami',
      scenarios: [
        {
          question: 'Memiliki proses yang masih bergantung pada kerja manual?',
          typicalRoot: 'Pekerjaan berulang di spreadsheet atau pesan harian.',
          practicalApproach:
            'Otomasi alur kerja ringan atau alat internal sederhana tanpa merombak semua sistem.',
        },
        {
          question: 'Sistem-sistem yang tidak saling berkomunikasi?',
          typicalRoot: 'Data stok, penjualan, dan akuntansi terpisah-pisah.',
          practicalApproach:
            'Menghubungkan sistem melalui integrasi API agar data sinkron otomatis.',
        },
        {
          question: 'Teknologi yang semakin sulit dirawat?',
          typicalRoot: 'Sistem lama yang rapuh dan sulit diperbarui.',
          practicalApproach:
            'Menstabilkan inti sistem dan mengganti bagian yang bermasalah saja.',
        },
        {
          question: 'Tidak yakin apa yang perlu dibangun, diganti, atau diintegrasikan?',
          typicalRoot: 'Ada tujuan bisnis, tetapi belum jelas opsi teknis terbaiknya.',
          practicalApproach:
            'Kami mengaudit alur kerja Anda dan menyusun opsi yang jujur sebelum membangun apa pun.',
        },
      ],
      methodologyTitle: 'Pahami → Kaji → Rekomendasikan → Bangun → Dukung',
      steps: [
        {
          title: 'Pahami',
          description: 'Mempelajari alur kerja, kendala, dan sistem yang sudah ada.',
        },
        {
          title: 'Kaji',
          description: 'Mengidentifikasi titik hambatan dan keterbatasan teknis.',
        },
        {
          title: 'Rekomendasikan',
          description: 'Mengajukan pendekatan sesuai kebutuhan nyata dan anggaran.',
        },
        {
          title: 'Bangun',
          description: 'Mengembangkan, mengintegrasikan, atau mengatur sistem.',
        },
        {
          title: 'Dukung',
          description: 'Merawat dan menyesuaikan sistem seiring bisnis berjalan.',
        },
      ],
      recommendationsTitle: 'Solusi yang tepat tidak selalu berarti aplikasi baru',
      recommendationsSubtitle: 'Tergantung hasil kajian, rekomendasinya dapat berupa:',
      possibleOutcomes: [
        'Memperbaiki sistem yang ada',
        'Mengintegrasikan beberapa sistem',
        'Mengotomatisasi proses manual',
        'Mengganti komponen lama',
        'Meningkatkan infrastruktur',
        'Membangun aplikasi baru',
        'Membuat perkakas internal',
        'Mengoperasikan atau merawat sistem',
      ],
      ctaTitle: 'Ceritakan apa yang ingin Anda selesaikan.',
      ctaSubtitle: 'Bukan promosi penjualan. Sekadar diskusi teknis yang terbuka.',
      ctaButton: 'Diskusikan kebutuhan Anda',
      learnApproach: 'Lihat detail pendekatan Solusi TI',
    },
    philosophy: {
      kicker: 'Filosofi',
      heading: 'Dibangun dari kebutuhan praktis.',
      supportingCopy:
        'Pangkreas bekerja di ranah teknologi fisik, infrastruktur digital, perangkat lunak, media, dan riset — menghubungkan berbagai kapabilitas untuk menyelesaikan masalah nyata.',
    },
    ecosystem: {
      kicker: 'Ekosistem',
      title: 'Kapabilitas yang terhubung',
      subtitle: 'Setiap unit menopang unit berikutnya dalam satu alur kerja nyata.',
      viewUnit: 'Lihat halaman unit',
      steps: [
        {
          id: 'connectivity',
          name: 'Connectivity',
          role: 'Akses & Telekomunikasi',
          enables: 'Menyediakan jalur data dan komunikasi dasar agar setiap perangkat selalu terhubung.',
        },
        {
          id: 'device-center',
          name: 'Device Center',
          role: 'Perangkat & Perawatan',
          enables: 'Menyediakan dan merawat laptop, PC, serta perangkat kerja sehari-hari.',
        },
        {
          id: 'digital-infrastructure',
          name: 'Digital Infrastructure',
          role: 'Jaringan & Sistem',
          enables: 'Menghubungkan perangkat ke dalam jaringan lokal, telepon kantor, dan server.',
        },
        {
          id: 'it-solutions',
          name: 'IT Solutions',
          role: 'Perangkat Lunak & Integrasi',
          enables: 'Membangun dan menyambungkan alur kerja digital di atas infrastruktur yang stabil.',
        },
        {
          id: 'digital-media-agency',
          name: 'Digital Media Agency',
          role: 'Media & Komunikasi',
          enables: 'Mendokumentasikan dan mengomunikasikan karya teknis secara jernih.',
        },
        {
          id: 'research-lab',
          name: 'Research Lab',
          role: 'Eksperimen & Purwarupa',
          enables: 'Menguji pendekatan dan perangkat baru untuk kebutuhan nyata berikutnya.',
        },
      ],
    },
    contact: {
      kicker: 'Percakapan',
      title: 'Ceritakan apa yang ingin Anda selesaikan',
      subtitle:
        'Kami memulai dengan memahami alur kerja dan kendala Anda terlebih dahulu, tanpa dorongan untuk membeli teknologi yang tidak perlu.',
      directEmail: 'Email',
      location: 'Lokasi',
      locationCity: 'Jakarta Selatan, Indonesia',
      operatingHours: 'Jam Kerja',
      hoursTime: 'Senin — Jumat, 09:00 – 18:00 WIB',
      form: {
        nameLabel: 'Nama',
        namePlaceholder: 'Alex Chandra',
        emailPhoneLabel: 'Email atau telepon',
        emailPhonePlaceholder: 'alex@example.com / 0812...',
        areaLabel: 'Topik atau unit',
        generalOption: 'Pertanyaan Umum',
        messageLabel: 'Apa yang sedang Anda hadapi?',
        messagePlaceholder: 'Jelaskan secara singkat kebutuhan atau kendala Anda...',
        submitButton: 'Kirim pesan',
        errorName: 'Mohon masukkan nama Anda.',
        errorContact: 'Mohon masukkan email atau nomor telepon.',
        errorMessage: 'Mohon tulis pesan Anda.',
        errorContactFormat: 'Mohon masukkan alamat email atau nomor telepon yang valid.',
        errorTooLong: 'Teks terlalu panjang. Nama maksimal 100 karakter dan pesan maksimal 5.000 karakter.',
        successTitle: 'Pesan diterima',
        successMessage:
          'Terima kasih, {name}. Tim kami untuk {unit} akan segera meninjau dan menghubungi Anda.',
        successMessageEmail:
          'Aplikasi email Anda telah dibuka dengan pesan untuk {unit}. Kirim email tersebut, dan tim kami akan membalas langsung.',
        submitting: 'Mengirim...',
        submitError:
          'Pesan belum terkirim. Silakan coba lagi atau email kami langsung di contact@pangkreas.com.',
        resetButton: 'Kirim pesan lain',
      },
    },
    servicesPage: {
      kicker: 'Layanan',
      title: 'Enam unit, satu cara kerja yang praktis.',
      intro:
        'Dari konektivitas dan perangkat hingga infrastruktur, perangkat lunak, media, dan riset. Pilih unit yang paling dekat dengan kebutuhan Anda, atau ceritakan masalahnya dan kami bantu arahkan.',
    },
    aboutPage: {
      kicker: 'Tentang Pangkreas',
      title: 'Grup teknologi dan bisnis yang dibangun dari kebutuhan nyata.',
      intro:
        'Pangkreas beroperasi di bidang konektivitas, perangkat, infrastruktur, perangkat lunak, media, dan riset. Setiap unit berdiri sendiri, namun saling menopang, sehingga satu kebutuhan bisa ditangani dari hulu ke hilir.',
    },
    blogPage: {
      kicker: 'Blog',
      title: 'Catatan dari lapangan.',
      intro: 'Tulisan tentang teknologi yang bekerja: proyek, pelajaran, dan cara kami mendekati masalah.',
      emptyTitle: 'Tulisan pertama sedang disiapkan',
      emptyDesc: 'Belum ada artikel yang terbit. Sementara itu, Anda bisa melihat layanan kami atau langsung berdiskusi dengan tim.',
      emptyCta: 'Lihat layanan',
    },
    unitPage: {
      backToHome: 'Kembali ke beranda',
      overview: 'Ringkasan',
      capabilities: 'Cakupan Kerja',
      whoItServes: 'Untuk Siapa',
      approach: 'Fokus Operasional',
      otherUnits: 'Unit Bisnis Lainnya',
      inquireUnit: 'Diskusikan kebutuhan',
    },
    footer: {
      tagline: 'Teknologi yang bekerja.',
      businessUnitsTitle: 'Unit Bisnis',
      locationTitle: 'Lokasi',
      contactTitle: 'Kontak',
      socialTitle: 'Jejaring',
      copyright: 'Pangkreas. Hak cipta dilindungi.',
      privacy: 'Kebijakan Privasi',
      cookies: 'Kebijakan Cookie',
      cookiePreferences: 'Preferensi cookie',
    },
    consent: {
      bannerLabel: 'Preferensi cookie',
      bannerText:
        'Kami menggunakan cookie dan teknologi serupa untuk memahami cara pengunjung berinteraksi dengan situs kami dan meningkatkan layanan kami. Anda dapat memilih apakah mengizinkan cookie analitik.',
      acceptAll: 'Terima Semua',
      rejectOptional: 'Tolak Opsional',
      preferences: 'Preferensi',
      policyLink: 'Kebijakan Cookie',
      dialogTitle: 'Preferensi cookie',
      dialogIntro:
        'Pilih teknologi opsional yang boleh kami gunakan. Anda dapat mengubahnya kapan saja melalui tautan di bagian bawah situs.',
      necessaryTitle: 'Wajib',
      necessaryDesc:
        'Diperlukan agar situs berfungsi, misalnya untuk mengingat bahasa dan pilihan ini. Selalu aktif.',
      analyticsTitle: 'Analitik',
      analyticsDesc:
        'Membantu kami memahami cara pengunjung menggunakan situs (halaman yang dilihat, seberapa jauh halaman digulir, tautan kontak yang dipakai) agar kami dapat memperbaikinya. Isi formulir dan data kontak tidak dikumpulkan.',
      marketingTitle: 'Pemasaran',
      marketingDesc: 'Kami tidak menggunakan teknologi pemasaran atau iklan apa pun.',
      alwaysOn: 'Selalu aktif',
      notUsed: 'Tidak digunakan',
      save: 'Simpan preferensi',
      close: 'Tutup',
    },
}
