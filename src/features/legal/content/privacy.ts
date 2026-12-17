import type { LegalDocument } from '../types'

/*
 * Draft for review by the company and, ideally, a lawyer familiar with
 * UU No. 27 Tahun 2022 (Pelindungan Data Pribadi). Every "[TO CONFIRM: …]"
 * marks information that has not been verified and must be filled in or
 * removed before this page is relied on. `{email}` is replaced with the
 * configured contact address.
 */
export const privacyPolicy: Record<'en' | 'id', LegalDocument> = {
  en: {
    kicker: 'Legal',
    title: 'Privacy Policy',
    intro:
      'This policy explains what personal data Pangkalan Kreasi collects through pangkreas.com, why, and what choices you have.',
    updatedLabel: 'Last updated',
    updated: '[TO CONFIRM: effective date]',
    sections: [
      {
        heading: 'Who we are',
        body: [
          'Pangkalan Kreasi ("Pangkreas", "we") is an IT solutions and technology services company based in Jakarta Selatan, Indonesia.',
          [
            'Legal entity: [TO CONFIRM: registered company name and legal form]',
            'Registered address: [TO CONFIRM: full address]',
            'Contact for privacy questions: {email}',
          ],
        ],
      },
      {
        heading: 'Information we collect',
        body: [
          'We only collect what is needed to answer your inquiry and to understand how the website is used:',
          [
            'Contact inquiries: the name, email address or phone number, area of interest and message you enter in the contact form or send to us by email.',
            'Website analytics, only if you allow it: pages viewed, how far pages are scrolled, which contact links are used, the referring website, and general device information such as browser, operating system, screen size and country. Analytics does not record what you type into forms.',
            'Preferences stored in your browser: your language choice and your cookie choices. These stay on your device.',
            'Server logs: like most websites, our web server and hosting provider may record technical data such as IP address, requested page, date and time, and browser type for security and troubleshooting. [TO CONFIRM: whether server access logs are kept, and for how long]',
          ],
        ],
      },
      {
        heading: 'How contact form data is handled',
        body: [
          'When you submit the contact form, your message is either sent to our inquiry system or opened in your own email app, addressed to {email}, for you to send. [TO CONFIRM: which of the two is in use, and, if an inquiry system is used, who operates it and where it stores data]',
          'We use what you send only to reply to you and to discuss the service you asked about. We do not sell it or use it for advertising.',
        ],
      },
      {
        heading: 'Why we process your data',
        body: [
          [
            'To respond to your inquiry and, where you ask for it, to prepare or provide a service (processing at your request or to take steps toward a contract).',
            'To understand and improve the website, only with your consent for analytics.',
            'To keep the website secure and working.',
            'To meet legal obligations that apply to us.',
          ],
        ],
      },
      {
        heading: 'Analytics',
        body: [
          'We use Umami, a privacy-focused analytics tool, to see how the website is used. It does not use cookies and is designed not to collect personal data, but we still load it only after you allow analytics in the cookie preferences. If your browser sends a "Do Not Track" signal, Umami does not record your visit even when analytics is allowed.',
          'Analytics provider: [TO CONFIRM: self-hosted Umami on our own server, or Umami Cloud operated by Umami Software, Inc.]',
        ],
      },
      {
        heading: 'Third-party services',
        body: [
          'We use these services to run the website and handle inquiries:',
          [
            'Website hosting: [TO CONFIRM: hosting provider and server location]',
            'Email: [TO CONFIRM: email service provider]',
            'Analytics: Umami, as described above.',
          ],
          'Fonts and all other website files are served from our own server: no third-party content is loaded when you visit.',
          '[TO CONFIRM: whether any of these providers store data outside Indonesia, and the safeguards used for such transfers]',
        ],
      },
      {
        heading: 'How long we keep data',
        body: [
          [
            'Contact inquiries: [TO CONFIRM: retention period]',
            'Analytics data: [TO CONFIRM: retention period]',
            'Server logs: [TO CONFIRM: retention period]',
          ],
          'Preferences stored in your browser remain until you clear them or change them.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'Under Indonesian law, including UU No. 27 Tahun 2022 on Personal Data Protection, you may have the right to:',
          [
            'get information about how your personal data is processed;',
            'access and obtain a copy of your personal data;',
            'correct inaccurate or incomplete data;',
            'ask us to stop processing, delete or destroy your data;',
            'withdraw consent you have given;',
            'object to decisions based solely on automated processing;',
            'restrict or suspend processing.',
          ],
          'To make a request, email {email}. We may need to confirm your identity before acting on it. [TO CONFIRM: response time the company commits to]',
        ],
      },
      {
        heading: 'Security',
        body: [
          'The website is served over HTTPS, and we limit access to inquiry data to the people who need it to respond. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
        ],
      },
      {
        heading: 'Changes to this policy',
        body: [
          'We will update this page when our practices change and revise the date above. Significant changes will be highlighted on the website.',
        ],
      },
    ],
  },
  id: {
    kicker: 'Legal',
    title: 'Kebijakan Privasi',
    intro:
      'Kebijakan ini menjelaskan data pribadi apa yang dikumpulkan Pangkalan Kreasi melalui pangkreas.com, alasannya, dan pilihan yang Anda miliki.',
    updatedLabel: 'Terakhir diperbarui',
    updated: '[TO CONFIRM: tanggal berlaku]',
    sections: [
      {
        heading: 'Siapa kami',
        body: [
          'Pangkalan Kreasi ("Pangkreas", "kami") adalah perusahaan solusi TI dan layanan teknologi yang berbasis di Jakarta Selatan, Indonesia.',
          [
            'Badan hukum: [TO CONFIRM: nama perusahaan terdaftar dan bentuk badan hukum]',
            'Alamat terdaftar: [TO CONFIRM: alamat lengkap]',
            'Kontak untuk pertanyaan privasi: {email}',
          ],
        ],
      },
      {
        heading: 'Informasi yang kami kumpulkan',
        body: [
          'Kami hanya mengumpulkan yang diperlukan untuk menjawab pertanyaan Anda dan memahami cara situs digunakan:',
          [
            'Pertanyaan melalui kontak: nama, alamat email atau nomor telepon, bidang yang diminati, dan pesan yang Anda isi di formulir kontak atau kirim lewat email.',
            'Analitik situs, hanya jika Anda mengizinkan: halaman yang dilihat, seberapa jauh halaman digulir, tautan kontak yang dipakai, situs perujuk, dan informasi umum perangkat seperti peramban, sistem operasi, ukuran layar, dan negara. Analitik tidak merekam isi formulir.',
            'Preferensi yang disimpan di peramban Anda: pilihan bahasa dan pilihan cookie. Data ini tetap berada di perangkat Anda.',
            'Log server: seperti kebanyakan situs, server web dan penyedia hosting kami dapat mencatat data teknis seperti alamat IP, halaman yang diminta, tanggal dan waktu, serta jenis peramban untuk keamanan dan pemecahan masalah. [TO CONFIRM: apakah log akses server disimpan, dan berapa lama]',
          ],
        ],
      },
      {
        heading: 'Cara data formulir kontak ditangani',
        body: [
          'Saat Anda mengirim formulir kontak, pesan Anda dikirim ke sistem pertanyaan kami atau dibuka di aplikasi email Anda sendiri, ditujukan ke {email}, untuk Anda kirim. [TO CONFIRM: mana yang digunakan, dan jika memakai sistem pertanyaan, siapa pengelolanya dan di mana datanya disimpan]',
          'Kami menggunakan data yang Anda kirim hanya untuk membalas Anda dan membahas layanan yang Anda tanyakan. Kami tidak menjualnya atau memakainya untuk iklan.',
        ],
      },
      {
        heading: 'Tujuan pemrosesan data',
        body: [
          [
            'Menanggapi pertanyaan Anda dan, bila Anda minta, menyiapkan atau memberikan layanan (pemrosesan atas permintaan Anda atau untuk langkah menuju perjanjian).',
            'Memahami dan memperbaiki situs, hanya dengan persetujuan Anda untuk analitik.',
            'Menjaga situs tetap aman dan berfungsi.',
            'Memenuhi kewajiban hukum yang berlaku bagi kami.',
          ],
        ],
      },
      {
        heading: 'Analitik',
        body: [
          'Kami menggunakan Umami, alat analitik yang berfokus pada privasi, untuk melihat cara situs digunakan. Umami tidak memakai cookie dan dirancang untuk tidak mengumpulkan data pribadi, tetapi kami tetap hanya memuatnya setelah Anda mengizinkan analitik di preferensi cookie. Jika peramban Anda mengirim sinyal "Do Not Track", Umami tidak mencatat kunjungan Anda meskipun analitik diizinkan.',
          'Penyedia analitik: [TO CONFIRM: Umami yang di-host sendiri di server kami, atau Umami Cloud yang dioperasikan oleh Umami Software, Inc.]',
        ],
      },
      {
        heading: 'Layanan pihak ketiga',
        body: [
          'Kami menggunakan layanan berikut untuk menjalankan situs dan menangani pertanyaan:',
          [
            'Hosting situs: [TO CONFIRM: penyedia hosting dan lokasi server]',
            'Email: [TO CONFIRM: penyedia layanan email]',
            'Analitik: Umami, seperti dijelaskan di atas.',
          ],
          'Font dan semua berkas situs lainnya disajikan dari server kami sendiri: tidak ada konten pihak ketiga yang dimuat saat Anda berkunjung.',
          '[TO CONFIRM: apakah ada penyedia yang menyimpan data di luar Indonesia, dan perlindungan yang digunakan untuk transfer tersebut]',
        ],
      },
      {
        heading: 'Berapa lama data disimpan',
        body: [
          [
            'Pertanyaan melalui kontak: [TO CONFIRM: masa penyimpanan]',
            'Data analitik: [TO CONFIRM: masa penyimpanan]',
            'Log server: [TO CONFIRM: masa penyimpanan]',
          ],
          'Preferensi yang tersimpan di peramban Anda tetap ada sampai Anda menghapus atau mengubahnya.',
        ],
      },
      {
        heading: 'Hak Anda',
        body: [
          'Berdasarkan hukum Indonesia, termasuk UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda dapat memiliki hak untuk:',
          [
            'mendapatkan informasi tentang pemrosesan data pribadi Anda;',
            'mengakses dan memperoleh salinan data pribadi Anda;',
            'memperbaiki data yang tidak akurat atau tidak lengkap;',
            'meminta kami menghentikan pemrosesan, menghapus, atau memusnahkan data Anda;',
            'menarik kembali persetujuan yang telah diberikan;',
            'mengajukan keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis;',
            'menunda atau membatasi pemrosesan.',
          ],
          'Untuk mengajukan permintaan, kirim email ke {email}. Kami mungkin perlu memastikan identitas Anda sebelum menindaklanjutinya. [TO CONFIRM: jangka waktu tanggapan yang disanggupi perusahaan]',
        ],
      },
      {
        heading: 'Keamanan',
        body: [
          'Situs ini disajikan melalui HTTPS, dan akses ke data pertanyaan dibatasi hanya untuk orang yang perlu menanggapinya. Tidak ada metode pengiriman atau penyimpanan yang sepenuhnya aman, sehingga kami tidak dapat menjamin keamanan mutlak.',
        ],
      },
      {
        heading: 'Perubahan kebijakan',
        body: [
          'Kami akan memperbarui halaman ini saat praktik kami berubah dan merevisi tanggal di atas. Perubahan penting akan diberitahukan di situs.',
        ],
      },
    ],
  },
}
