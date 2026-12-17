import type { LegalDocument } from '../types'

/*
 * Describes what the site actually stores today. Keep it in step with
 * `src/features/consent/consent-store.ts`, `src/stores/language-store.ts`
 * and `src/lib/analytics.ts` whenever those change.
 */
export const cookiePolicy: Record<'en' | 'id', LegalDocument> = {
  en: {
    kicker: 'Legal',
    title: 'Cookie Policy',
    intro:
      'This page explains the cookies and similar technologies pangkreas.com uses, and how you can change your choices.',
    updatedLabel: 'Last updated',
    updated: '[TO CONFIRM: effective date]',
    sections: [
      {
        heading: 'What cookies and similar technologies are',
        body: [
          'Cookies are small text files a website stores in your browser. Similar technologies, such as the browser\'s local storage, keep information on your device in much the same way. Some are needed for a website to work; others are optional and help the owner understand how the site is used.',
          'This website currently sets no cookies. It uses your browser\'s local storage for the items listed below, and treats those items with the same consent rules as cookies.',
        ],
      },
      {
        heading: 'Necessary (always on)',
        body: [
          'Needed for the website to work as you expect. They cannot be switched off, and they never leave your device.',
          [
            'pangkreas_language_pref (local storage): remembers your language choice. Kept until you clear it.',
            'pangkreas_consent (local storage): remembers your cookie choices and when you made them, so we do not ask on every visit. Kept until you clear it, or until we change the categories and ask again.',
            'umami.disabled (local storage): set when you withdraw analytics consent you gave earlier, so the analytics script stops sending data. Removed when you allow analytics again.',
          ],
        ],
      },
      {
        heading: 'Analytics (optional, off until you allow it)',
        body: [
          'If you allow analytics, we load Umami to count page views and a few interactions: how far pages are scrolled, which service pages are opened, when contact links are used, and when the contact form is started or sent. It does not record what you type, and it does not set cookies or identify you across websites.',
          'The analytics script is not loaded at all until you choose to allow it. If your browser sends a "Do Not Track" signal, no visit is recorded even when analytics is allowed.',
        ],
      },
      {
        heading: 'Marketing (not used)',
        body: [
          'We do not use marketing or advertising technologies. If that changes, we will add the category here and ask for your consent before using any.',
        ],
      },
      {
        heading: 'Changing your choices',
        body: [
          'You can change your choices at any time with "Cookie preferences" at the bottom of every page. You can also clear this site\'s data in your browser settings, after which we will ask again.',
          'When you withdraw analytics consent, no further analytics data is sent from your browser from that moment on. Data already collected before you withdrew is not linked to your name or contact details, so we cannot single out and delete your past visits; it is kept for the analytics retention period described in our Privacy Policy.',
        ],
      },
      {
        heading: 'More information',
        body: [
          'For how we handle personal data, see our Privacy Policy. For questions, email {email}.',
        ],
      },
    ],
  },
  id: {
    kicker: 'Legal',
    title: 'Kebijakan Cookie',
    intro:
      'Halaman ini menjelaskan cookie dan teknologi serupa yang digunakan pangkreas.com, serta cara mengubah pilihan Anda.',
    updatedLabel: 'Terakhir diperbarui',
    updated: '[TO CONFIRM: tanggal berlaku]',
    sections: [
      {
        heading: 'Apa itu cookie dan teknologi serupa',
        body: [
          'Cookie adalah berkas teks kecil yang disimpan situs di peramban Anda. Teknologi serupa, seperti local storage peramban, menyimpan informasi di perangkat Anda dengan cara yang mirip. Sebagian diperlukan agar situs berfungsi; sebagian lainnya opsional dan membantu pemilik situs memahami cara situs digunakan.',
          'Saat ini situs ini tidak memasang cookie. Situs ini memakai local storage peramban untuk hal-hal di bawah, dan memperlakukannya dengan aturan persetujuan yang sama seperti cookie.',
        ],
      },
      {
        heading: 'Wajib (selalu aktif)',
        body: [
          'Diperlukan agar situs berfungsi sebagaimana mestinya. Tidak dapat dimatikan, dan tidak pernah keluar dari perangkat Anda.',
          [
            'pangkreas_language_pref (local storage): mengingat pilihan bahasa Anda. Disimpan sampai Anda menghapusnya.',
            'pangkreas_consent (local storage): mengingat pilihan cookie Anda dan kapan dibuat, agar kami tidak bertanya di setiap kunjungan. Disimpan sampai Anda menghapusnya, atau sampai kami mengubah kategori dan bertanya lagi.',
            'umami.disabled (local storage): dipasang saat Anda menarik persetujuan analitik yang sebelumnya diberikan, agar skrip analitik berhenti mengirim data. Dihapus saat Anda mengizinkan analitik lagi.',
          ],
        ],
      },
      {
        heading: 'Analitik (opsional, mati sampai Anda mengizinkan)',
        body: [
          'Jika Anda mengizinkan analitik, kami memuat Umami untuk menghitung tampilan halaman dan beberapa interaksi: seberapa jauh halaman digulir, halaman layanan yang dibuka, saat tautan kontak dipakai, dan saat formulir kontak mulai diisi atau dikirim. Umami tidak merekam isi ketikan Anda, tidak memasang cookie, dan tidak mengenali Anda di situs lain.',
          'Skrip analitik sama sekali tidak dimuat sampai Anda memilih untuk mengizinkannya. Jika peramban Anda mengirim sinyal "Do Not Track", kunjungan tidak dicatat meskipun analitik diizinkan.',
        ],
      },
      {
        heading: 'Pemasaran (tidak digunakan)',
        body: [
          'Kami tidak menggunakan teknologi pemasaran atau iklan. Jika hal ini berubah, kami akan menambahkan kategorinya di sini dan meminta persetujuan Anda sebelum menggunakannya.',
        ],
      },
      {
        heading: 'Mengubah pilihan Anda',
        body: [
          'Anda dapat mengubah pilihan kapan saja melalui "Preferensi cookie" di bagian bawah setiap halaman. Anda juga dapat menghapus data situs ini di pengaturan peramban, lalu kami akan bertanya lagi.',
          'Saat Anda menarik persetujuan analitik, tidak ada lagi data analitik yang dikirim dari peramban Anda sejak saat itu. Data yang sudah terkumpul sebelumnya tidak terhubung dengan nama atau data kontak Anda, sehingga kami tidak dapat memilah dan menghapus kunjungan Anda sebelumnya; data tersebut disimpan sesuai masa penyimpanan analitik dalam Kebijakan Privasi kami.',
        ],
      },
      {
        heading: 'Informasi lebih lanjut',
        body: [
          'Untuk cara kami menangani data pribadi, lihat Kebijakan Privasi kami. Untuk pertanyaan, kirim email ke {email}.',
        ],
      },
    ],
  },
}
