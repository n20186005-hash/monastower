// Registry topik long-tail untuk monastower.com (Monas Jakarta).
// Arsitektur data-driven: setiap entri menjadi halaman independen di /<slug>/.
// Entri dengan `ready: false` belum di-build; saat sebuah halaman selesai
// ditulis, set `ready: true` agar masuk getStaticPaths dan sitemap.

import { priceAnswer, hoursAnswer, admissionAnswer } from './visit';

export type TopicGroup =
  | 'tiket'
  | 'sejarah'
  | 'kuliner'
  | 'wisata'
  | 'itinerary'
  | 'transportasi'
  | 'logistik';

export interface TopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface Topic {
  slug: string;
  group: TopicGroup;
  /** Label pendek untuk breadcrumb, footer, dan klaster internal. */
  navLabel: string;
  /** Judul halaman (akan ditambahi " | Monas Jakarta — Panduan Wisata"). */
  title: string;
  description: string;
  /** Judul H1 yang cocok dengan search intent. */
  h1: string;
  lead: string;
  /** Bulan tahun pembaruan terakhir, mis. "Oktober 2026". */
  updated: string;
  sections: TopicSection[];
  faqs: TopicFaq[];
  /** Slug topik lain atau path halaman utama (mis. "/tiket") untuk internal linking. */
  related: string[];
  /** True bila halaman sudah lengkap dan boleh di-build. */
  ready: boolean;
}

export const TOPIC_GROUP_LABELS: Record<TopicGroup, string> = {
  tiket: 'Tiket & kunjungan',
  sejarah: 'Sejarah & budaya',
  kuliner: 'Kuliner & kafe',
  wisata: 'Wisata sekitar',
  itinerary: 'Rencana perjalanan',
  transportasi: 'Transportasi',
  logistik: 'Logistik & akses',
};

// Label untuk halaman utama yang bukan topik (digunakan di blok "Bacaan terkait").
export const MAIN_LINKS: Record<string, string> = {
  '/': 'Beranda',
  '/tiket': 'Tiket & jam buka',
  '/sejarah': 'Sejarah Monas',
  '/arsitektur': 'Arsitektur & simbol',
  '/transportasi': 'Transportasi',
  '/sekitar': 'Sekitar Monas',
};

// 30 draf slug sesuai rencana. Isi konten lalu set ready:true per instruksi.
export const topics: Record<string, Topic> = {
  // A. Tiket & kunjungan
  'harga-tiket-masuk-monas': {
    slug: 'harga-tiket-masuk-monas',
    group: 'tiket',
    navLabel: 'Harga tiket',
    title: 'Harga Tiket Masuk Monas 2026: Puncak, Museum & Taman',
    description: 'Referensi tarif masuk Monas per laporan Beritajakarta 2 Januari 2026: puncak Rp24.000, museum Rp8.000, serta catatan kawasan taman, kategori pengunjung, dan hal yang perlu dikonfirmasi ke UPK Monas.',
    h1: 'Harga Tiket Masuk Monas: puncak, museum, dan taman',
    lead: 'Monumen Nasional punya beberapa jenis akses dengan tarif berbeda. Halaman ini merangkum referensi tarif historis 2 Januari 2026 dan menjelaskan apa saja yang perlu dikonfirmasi sebelum membeli tiket.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Ringkasan tarif referensi (2 Januari 2026)',
        paragraphs: [
          'Laporan Beritajakarta tanggal 2 Januari 2026 menyebut dua produk utama: tiket pelataran puncak dan tiket museum atau cawan di dasar tugu. Angka di bawah hanya referensi historis, bukan konfirmasi tarif pada hari kunjungan Anda.',
        ],
        bullets: [
          'Pelataran puncak — dewasa <strong>Rp24.000</strong>, mahasiswa Rp13.000, anak/pelajar Rp6.000.',
          'Museum / cawan — dewasa <strong>Rp8.000</strong>, mahasiswa Rp5.000, anak/pelajar Rp3.000.',
        ],
        callout: 'Angka di atas berasal dari laporan Beritajakarta 2 Januari 2026 dan hanya sebagai referensi historis. Tarif, kategori termasuk wisatawan asing, biaya kartu, dan kuota dapat berubah; konfirmasikan ke UPK Monas pada hari kunjungan.',
      },
      {
        heading: 'Apa yang termasuk dalam setiap tiket',
        paragraphs: [
          'Dua produk utama memiliki cakupan berbeda, sehingga penting memilih sesuai rencana kunjungan.',
        ],
        bullets: [
          'Tiket pelataran puncak mencakup naik lift ke ketinggian sekitar <strong>115 meter</strong> dan menikmati panorama Jakarta dari pelataran atas.',
          'Tiket museum / cawan mencakup ruang pamer di dasar tugu beserta koleksi yang dipamerkan.',
          'Jangan menganggap tiket museum otomatis mencakup pelataran puncak, atau sebaliknya.',
        ],
      },
      {
        heading: 'Kawasan taman di luar tugu',
        paragraphs: [
          'Monas dikelilingi ruang terbuka hijau Lapangan Medan Merdeka. Panduan ini tidak memverifikasi kebijakan akses taman saat ini karena tiap fasilitas dikelola secara terpisah.',
        ],
        callout: 'Panduan ini tidak memverifikasi kebijakan masuk taman saat ini. Konfirmasikan jenis tiket, fasilitas yang termasuk, dan biaya yang berlaku ke UPK Monas.',
      },
      {
        heading: 'Kategori pengunjung & hal yang perlu dikonfirmasi',
        bullets: [
          'Kategori tarif umumnya membedakan dewasa, mahasiswa, dan anak/pelajar; bawa dokumen pendukung bila diperlukan.',
          'Status wisatawan asing dan cakupannya perlu dikonfirmasi langsung ke loket resmi.',
          'Metode pembayaran dan biaya kartu (laporan menyebut JakCard atau kartu Bank DKI) dapat berubah; tanyakan sebelum datang.',
          'Kuota pengunjung per sesi, terutama untuk lift puncak, diatur petugas di lokasi.',
        ],
      },
    ],
    faqs: [
      { q: 'Berapa harga tiket masuk Monas untuk naik ke puncak?', a: priceAnswer },
      { q: 'Apakah masuk ke kawasan taman Monas gratis?', a: admissionAnswer },
      { q: 'Di mana tiket Monas dibeli?', a: 'Laporan Beritajakarta 2 Januari 2026 menyebut JakCard atau kartu terbitan Bank DKI. Konfirmasikan kanal pembelian, kartu yang diterima, biaya kartu, cakupan tiket, dan ketersediaan kuota melalui UPK Monas pada tanggal kunjungan.' },
      { q: 'Apakah tiket museum sudah termasuk naik ke puncak?', a: 'Tidak otomatis. Tiket museum / cawan dan tiket pelataran puncak adalah produk berbeda. Konfirmasikan cakupan masing-masing di loket resmi agar tidak salah memilih.' },
    ],
    related: ['/tiket', 'harga-tiket-naik-puncak-monas', 'cara-beli-tiket-monas-online', 'jam-buka-monas-dan-waktu-terbaik-kunjung', '/transportasi'],
    ready: true,
  },
  'cara-beli-tiket-monas-online': {
    slug: 'cara-beli-tiket-monas-online',
    group: 'tiket',
    navLabel: 'Beli tiket online',
    title: 'Cara Membeli Tiket Monas: JakCard, Loket & Hal yang Dikonfirmasi',
    description: 'Referensi cara membeli tiket Monas: JakCard Bank DKI, loket resmi UPK Monas, kanal pembelian, dan hal yang perlu dikonfirmasi sebelum berkunjung.',
    h1: 'Cara Membeli Tiket Monas: loket, kartu, dan konfirmasi',
    lead: 'Laporan Beritajakarta 2 Januari 2026 menyebut penggunaan JakCard atau kartu terbitan Bank DKI untuk tiket Monas. Karena kanal pembelian dapat berubah, halaman ini merangkum apa yang perlu Anda konfirmasi.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Referensi kanal pembelian (2 Januari 2026)',
        paragraphs: [
          'Laporan Beritajakarta 2 Januari 2026 menyebut JakCard atau kartu terbitan Bank DKI sebagai bagian dari sistem tiket Monas. Panduan ini tidak memverifikasi apakah pembelian sudah tersedia daring atau hanya di loket.',
        ],
        callout: 'Laporan 2 Januari 2026 bukan jaminan kanal saat ini. Konfirmasikan metode pembelian, kartu yang diterima, dan biaya kartu melalui UPK Monas atau kanal resmi DKI Jakarta sebelum datang.',
      },
      {
        heading: 'Langkah umum di lokasi',
        bullets: [
          'Masuk lewat pintu kawasan yang aktif, lalu ikuti penunjuk arah ke loket resmi.',
          'Konfirmasikan produk tiket (puncak atau museum) dan cakupannya sebelum membayar.',
          'Tanyakan biaya kartu, isi ulang, dan apakah kartu bisa dipakai untuk fasilitas lain.',
          'Simpan bukti pembayaran untuk masuk ke lift atau museum.',
        ],
      },
      {
        heading: 'Hal yang sering dikonfirmasi pengunjung',
        bullets: [
          'Apakah pembelian sudah bisa daring/online, atau hanya di loket?',
          'Kartu apa yang diterima dan berapa biaya pengurusannya?',
          'Apakah saldo kartu bisa dikembalikan atau dipakai kunjungan berikutnya?',
          'Bagaimana kuota lift puncak diatur pada hari libur?',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana tiket Monas dibeli?', a: 'Laporan Beritajakarta 2 Januari 2026 menyebut JakCard atau kartu terbitan Bank DKI. Konfirmasikan kanal pembelian, kartu yang diterima, biaya kartu, cakupan tiket, dan ketersediaan kuota melalui UPK Monas pada tanggal kunjungan.' },
      { q: 'Berapa harga tiket masuk Monas untuk naik ke puncak?', a: priceAnswer },
      { q: 'Apakah tiket Monas bisa dibeli online?', a: 'Panduan ini tidak memverifikasi ketersediaan pembelian daring saat ini. Laporan 2 Januari 2026 menyebut kartu Bank DKI; konfirmasikan kanal resmi (loket UPK Monas atau kanal DKI Jakarta) pada tanggal kunjungan.' },
      { q: 'Apakah kartu tiket Monas bisa dipakai berkali-kali?', a: 'Tergantung kebijakan berlaku. Konfirmasikan masa berlaku, saldo, dan penggunaan ulang kartu ke petugas loket resmi.' },
    ],
    related: ['/tiket', 'harga-tiket-masuk-monas', 'harga-tiket-naik-puncak-monas', '/transportasi', '/sekitar'],
    ready: true,
  },
  'jam-buka-monas-dan-waktu-terbaik-kunjung': {
    slug: 'jam-buka-monas-dan-waktu-terbaik-kunjung',
    group: 'tiket',
    navLabel: 'Jam & waktu terbaik',
    title: 'Jam Buka Monas & Waktu Terbaik Berkunjung (2026)',
    description: 'Jam listing Monas per Google Maps 19 Oktober 2026 (Selasa–Minggu 08.00–21.00, Senin tutup) serta tips memilih waktu kunjungan yang nyaman.',
    h1: 'Jam Buka Monas & Waktu Terbaik Berkunjung',
    lead: 'Monas menampilkan jam listing berbeda antar sumber. Halaman ini merangkum listing Maps 19 Oktober 2026, laporan 2 Januari 2026, dan tips memilih waktu berkunjung.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Jam listing yang ditemukan',
        bullets: [
          'Google Maps (diperiksa 19 Oktober 2026): <strong>Selasa–Minggu 08.00–21.00</strong>, Senin tutup.',
          'Beritajakarta 2 Januari 2026 melaporkan layanan 06.00–18.00 pada hari tersebut.',
        ],
        callout: 'Kedua sumber berbeda tanggal dan cakupan. Jangan samakan jam listing dengan jam taman, museum, loket, atau pelataran puncak. Konfirmasikan setiap fasilitas ke operator pada tanggal kunjungan.',
      },
      {
        heading: 'Memilih waktu kunjungan',
        bullets: [
          'Pagi hari setelah kawasan dibuka umumnya lebih sepi dan nyaman untuk foto.',
          'Siang hari cenderung panas; kombinasi museum lalu pelataran puncak pada sore hari sering lebih nyaman.',
          'Akhir pekan dan hari libur lebih padat, terutama antrean lift puncak.',
          'Senin tutup untuk sebagian besar layanan; rencanakan hari kunjungan selain Senin bila memungkinkan.',
        ],
      },
      {
        heading: 'Faktor cuaca & acara',
        paragraphs: [
          'Akses ke pelataran puncak dapat dibatasi oleh kondisi cuaca dan acara khusus di sekitar Lapangan Medan Merdeka.',
        ],
        callout: 'Akses ke puncak dapat ditutup sementara karena cuaca, perawatan, atau acara khusus. Periksa pengumuman resmi bila Anda datang khusus untuk naik ke atas.',
      },
    ],
    faqs: [
      { q: 'Jam berapa Monas buka dan hari apa saja tutup?', a: hoursAnswer },
      { q: 'Kapan waktu terbaik mengunjungi Monas?', a: 'Pagi hari setelah pembukaan umumnya lebih sepi; sore hari cocok untuk panorama dari puncak. Hindari akhir pekan dan hari libur bila ingin menghindari antrean lift.' },
      { q: 'Apakah Monas tutup setiap Senin?', a: 'Listing Maps 19 Oktober 2026 menunjukkan Senin tutup untuk Monas, namun cakupan tiap fasilitas bisa berbeda. Konfirmasikan ke operator pada tanggal kunjungan.' },
      { q: 'Bolehkah berkunjung saat hujan?', a: 'Kawasan taman bisa diakses saat hujan ringan, namun akses lift puncak dan sebagian fasilitas luar ruang dapat dibatasi. Pantau cuaca dan pengumuman resmi.' },
    ],
    related: ['/tiket', 'harga-tiket-masuk-monas', 'harga-tiket-naik-puncak-monas', '/sekitar'],
    ready: true,
  },
  'harga-tiket-naik-puncak-monas': {
    slug: 'harga-tiket-naik-puncak-monas',
    group: 'tiket',
    navLabel: 'Tiket puncak',
    title: 'Harga Tiket Naik Puncak Monas & Cara ke Pelataran Atas',
    description: 'Referensi tarif naik ke pelataran puncak Monas (Rp24.000 dewasa per laporan 2 Januari 2026), cara naik lift, ketinggian 115 meter, dan tips antrean.',
    h1: 'Harga Tiket Naik Puncak Monas & Cara ke Atas',
    lead: 'Pelataran puncak Monas berada pada ketinggian sekitar 115 meter dan dicapai dengan lift dari dasar tugu. Halaman ini merangkum referensi tarif puncak dan langkah mencapai pelataran atas.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Referensi tarif pelataran puncak',
        bullets: [
          'Dewasa <strong>Rp24.000</strong>',
          'Mahasiswa Rp13.000',
          'Anak / pelajar Rp6.000',
        ],
        callout: 'Angka dari laporan Beritajakarta 2 Januari 2026 dan hanya referensi historis. Konfirmasikan tarif, kategori wisatawan asing, biaya kartu, dan kuota ke UPK Monas.',
      },
      {
        heading: 'Cara naik ke pelataran puncak',
        bullets: [
          'Masuk lewat pintu kawasan aktif, lalu ikuti penunjuk arah ke dasar tugu (cawan).',
          'Konfirmasikan loket, metode pembelian, dan cakupan tiket pelataran puncak.',
          'Ikuti antrean menuju lift; petugas mengatur kapasitas pengunjung per sesi naik.',
          'Lift membawa Anda ke pelataran puncak setinggi sekitar 115 meter.',
        ],
      },
      {
        heading: 'Tips menghindari antrean lift',
        bullets: [
          'Antrean terpanjang biasanya akhir pekan, hari libur, dan menjelang sore.',
          'Datang pagi hari setelah pembukaan bila ingin memaksimalkan waktu.',
          'Gabungkan kunjungan museum terlebih dahulu, lalu naik ke puncak pada sore hari.',
        ],
      },
    ],
    faqs: [
      { q: 'Berapa harga tiket masuk Monas untuk naik ke puncak?', a: priceAnswer },
      { q: 'Bagaimana cara naik ke atas Monas?', a: 'Beli tiket puncak di loket resmi, ikuti antrean ke lift, lalu nikmati panorama dari pelataran puncak setinggi sekitar 115 meter. Antrean lebih panjang pada akhir pekan dan hari libur.' },
      { q: 'Berapa lama antrean lift ke puncak Monas?', a: 'Tidak ada angka pasti karena bergantung hari dan jumlah pengunjung. Antrean terpanjang biasanya akhir pekan, hari libur, dan menjelang sore. Datang pagi hari setelah kawasan dibuka adalah cara paling aman.' },
      { q: 'Apakah puncak Monas tutup saat hujan?', a: 'Akses puncak dapat ditutup sementara karena cuaca, perawatan, atau acara khusus. Periksa pengumuman resmi bila Anda datang khusus untuk naik ke atas.' },
    ],
    related: ['harga-tiket-masuk-monas', '/tiket', 'jam-buka-monas-dan-waktu-terbaik-kunjung', '/sekitar'],
    ready: true,
  },
  'biaya-parkir-dan-akses-kendaraan-monas': {
    slug: 'biaya-parkir-dan-akses-kendaraan-monas',
    group: 'logistik',
    navLabel: 'Parkir & kendaraan',
    title: 'Parkir & Akses Kendaraan ke Monas: Biaya, Lokasi, dan Tips',
    description: 'Catatan parkir dan akses kendaraan ke Monas: lokasi parkir di sekitar Medan Merdeka, transportasi umum, dan hal yang perlu dikonfirmasi.',
    h1: 'Parkir & Akses Kendaraan ke Monas',
    lead: 'Monas berada di tengah Lapangan Medan Merdeka, Jakarta Pusat. Halaman ini merangkum opsi parkir dan akses kendaraan serta transportasi umum yang kerap digunakan pengunjung.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Parkir di sekitar Monas',
        paragraphs: [
          'Beberapa area parkir berada di sekitar Lapangan Medan Merdeka, termasuk kawasan IRTI dan sisi jalan yang dikelola. Kapasitas dan tarif bervariasi antar lokasi.',
        ],
        bullets: [
          'Area parkir tersebar di tepi Medan Merdeka; pilih yang paling dekat dengan pintu kawasan yang ingin diakses.',
          'Tarif parkir kendaraan umum dan roda dua bervariasi; panduan ini tidak memverifikasi angka pasti.',
        ],
        callout: 'Tarif dan ketersediaan slot parkir dapat berubah. Konfirmasikan tarif, jam operasional parkir, dan kapasitas ke pengelola parkir setempat pada hari kunjungan.',
      },
      {
        heading: 'Akses dengan transportasi umum',
        bullets: [
          'Stasiun KRL terdekat dan rute TransJakarta serta MRT kerap menjadi pilihan menghindari kemacetan.',
          'Titik turun terdekat bervariasi; pilih yang paling dekat dengan pintu kawasan yang ingin Anda masuki.',
        ],
        callout: 'Lihat panduan transportasi umum untuk detail stasiun dan halte terdekat.',
      },
      {
        heading: 'Tips berkendara ke Monas',
        bullets: [
          'Jalan di sekitar Medan Merdeka sering padat, terutama akhir pekan dan hari libur.',
          'Pertimbangkan transportasi umum bila Anda datang dari luar Jakarta Pusat.',
          'Siapkan waktu ekstra untuk mencari parkir pada jam sibuk.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana saya bisa parkir mobil dekat Monas?', a: 'Beberapa area parkir berada di sekitar Lapangan Medan Merdeka, termasuk kawasan IRTI dan sisi jalan dikelola. Tarif dan ketersediaan bervariasi; konfirmasikan ke pengelola parkir setempat pada hari kunjungan.' },
      { q: 'Bagaimana cara ke Monas tanpa kendaraan pribadi?', a: 'Stasiun KRL, halte TransJakarta, dan stasiun MRT dapat menjadi pilihan. Pilih titik turun terdekat dengan pintu kawasan yang ingin diakses.' },
      { q: 'Apakah parkir Monas aman untuk mobil?', a: 'Kawasan parkir dikelola pihak setempat; praktikkan pengamanan kendaraan seperti biasa dan konfirmasikan jam operasional parkir sebelum meninggalkan kendaraan.' },
      { q: 'Berapa tarif parkir di Monas?', a: 'Panduan ini tidak memverifikasi angka tarif parkir saat ini. Tarif kendaraan umum dan roda dua bervariasi antar lokasi parkir di sekitar Medan Merdeka; konfirmasikan ke pengelola parkir setempat.' },
    ],
    related: ['/transportasi', '/tiket', 'jam-buka-monas-dan-waktu-terbaik-kunjung', '/sekitar'],
    ready: true,
  },

  // B. Sejarah & budaya
  'sejarah-pembangunan-monumen-nasional': {
    slug: 'sejarah-pembangunan-monumen-nasional',
    group: 'sejarah',
    navLabel: 'Sejarah Monas',
    title: 'Sejarah Pembangunan Monumen Nasional: 1954–1975',
    description: 'Kronologi pembangunan Monas: usulan 1954, sayembara 1955, patok pertama 1961, dan pembukaan publik 1975, lengkap dengan tokoh kunci dan kendala yang memperlambat proyek.',
    h1: 'Sejarah Pembangunan Monumen Nasional: dari gagasan ke tugu',
    lead: 'Monas dibangun hampir dua dekade, melewati sayembara, pergantian rezim, dan kendala ekonomi. Halaman ini merangkum kronologi pembangunan serta tokoh-tokoh yang mewarnainya.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: '1954: gagasan pertama dan panitia',
        paragraphs: [
          'Pada awal dekade kemerdekaan, usulan mendirikan monumen nasional muncul berulang kali. Pada 1954, tokoh seperti Sarwoko Martokoesoemo mendorong pembentukan panitia agar gagasan itu tidak berhenti di wacana. Saat itu Jakarta belum memiliki penanda pusat memori kemerdekaan.',
        ],
      },
      {
        heading: '1955: sayembara desain dan Frederich Silaban',
        paragraphs: [
          'Pemerintah kemudian menggelar sayembara desain; rancangan Frederich Silaban terpilih. Namun pembangunan belum langsung berjalan dan proyek sempat tertunda.',
        ],
      },
      {
        heading: '1959: Panitia Nasional dan arahan Soekarno',
        paragraphs: [
          'Pada 1959 Presiden Soekarno membentuk Panitia Nasional Pembangunan Monumen Nasional dengan gagasan sentral "api yang tak kunjung padam". Desain akhir disusun oleh R.M. Soedarsono mengikuti arahan Soekarno, dengan Roosseno bertindak sebagai konsultan struktur.',
        ],
      },
      {
        heading: '17 Agustus 1961: patok pertama di Lapangan Merdeka',
        paragraphs: [
          'Di hari ulang tahun kemerdekaan, Soekarno memasang patok pertama di Lapangan Merdeka. Kondisi politik dan ekonomi pertengahan 1960-an memperlambat pembangunan; pekerjaan sempat berjalan jauh dari rencana.',
        ],
      },
      {
        heading: '12 Juli 1975: pembukaan untuk publik',
        paragraphs: [
          'Setelah tersendat lebih dari satu dekade, Monas resmi dibuka untuk publik pada masa pemerintahan Soeharto. Tugu setinggi 132 meter menjadi penanda yang tak terpisahkan dari Lapangan Merdeka.',
        ],
        callout: 'Ringkasan disusun dari sumber terbuka; tahun dan tokoh dapat diverifikasi lebih lanjut pada arsip media nasional dan kanal resmi pemerintahan.',
      },
    ],
    faqs: [
      { q: 'Kapan Monas mulai dibangun dan selesai?', a: 'Patok pertama dipasang 17 Agustus 1961, dan Monas resmi dibuka untuk publik pada 12 Juli 1975. Antara keduanya, pembangunan sempat tersendat karena kondisi politik dan ekonomi.' },
      { q: 'Siapa arsitek Monas?', a: 'Sayembara dimenangkan Frederich Silaban, tetapi desain akhir disusun R.M. Soedarsono mengikuti arahan Presiden Soekarno, dengan Roosseno sebagai konsultan struktur.' },
      { q: 'Berapa tinggi Monas?', a: 'Monas menjulang 132 meter, terdiri dari obelisk 117,7 meter dan lidah api sekitar 14,5 meter di puncak.' },
      { q: 'Mengapa pembangunan Monas lama?', a: 'Pergantian rezim, kendala ekonomi, dan kondisi politik pertengahan 1960-an membuat proyek berjalan jauh dari rencana awal sebelum akhirnya dibuka tahun 1975.' },
    ],
    related: ['/sejarah', 'arsitektur-dan-makna-filosofis-cawan-monas', 'taman-medan-merdeka-sejarah', '/arsitektur'],
    ready: true,
  },
  'arsitektur-dan-makna-filosofis-cawan-monas': {
    slug: 'arsitektur-dan-makna-filosofis-cawan-monas',
    group: 'sejarah',
    navLabel: 'Arsitektur Monas',
    title: 'Cawan Monas: Makna Filosofis Yoni & Isi di Dalamnya',
    description: 'Cawan di dasar Monas dimaknai sebagai yoni dalam kosmologi Nusantara. Pelajari filsafat, ruang di dalamnya (museum & Ruang Kemerdekaan), dan hubungannya dengan obelisk.',
    h1: 'Cawan Monas: makna filosofis dan ruang di dalamnya',
    lead: 'Bentuk cawan di dasar Monas bukan sekadar pondasi. Dalam bacaan yang lazim, ia mewakili yoni—wadah kehidupan—dan di dalamnya kini berisi museum serta ruang kemerdekaan.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Cawan sebagai yoni',
        paragraphs: [
          'Cawan di dasar Monas dimaknai sebagai yoni—wadah kehidupan dan kesuburan. Bersama obelisk (lingga) di atasnya, susunan ini mengikuti kosmologi lingga–yoni yang akrab dalam tradisi Nusantara.',
        ],
        callout: 'Interpretasi simbolis merupakan bacaan lazim di sumber publik dan bukan klaim resmi pengelola.',
      },
      {
        heading: 'Ruang di dalam cawan',
        bullets: [
          'Di dalam cawan berdiri <strong>Museum Sejarah Nasional</strong>, tempat koleksi sejarah dipamerkan.',
          'Terdapat juga <strong>Ruang Kemerdekaan</strong> yang merangkum narasi proklamasi.',
          'Cawan menjadi fondasi sejarah bagi semangat yang menjulang di atasnya.',
        ],
      },
      {
        heading: 'Hubungan dengan obelisk dan lidah api',
        paragraphs: [
          'Obelisk setinggi 117,7 meter (lingga) berdiri di atas cawan, dan lidah api sekitar 14,5 meter berada di puncak; total Monas 132 meter. Pelataran observasi pada ketinggian 115 meter dicapai dengan lift.',
        ],
        callout: 'Angka dimensi dapat berbeda pada literatur yang berbeda; panduan ini merangkum angka yang lazim dikutip.',
      },
    ],
    faqs: [
      { q: 'Apa makna cawan Monas?', a: 'Cawan di dasar Monas lazim dimaknai sebagai yoni dalam kosmologi lingga–yoni Nusantara, melambangkan wadah kehidupan dan kesuburan.' },
      { q: 'Apa yang ada di dalam cawan Monas?', a: 'Di dalam cawan berisi Museum Sejarah Nasional dan Ruang Kemerdekaan. Konfirmasikan jam dan akses museum ke pengelola pada tanggal kunjungan.' },
      { q: 'Berapa tinggi cawan dan obelisk Monas?', a: 'Obelisk setinggi 117,7 meter dan lidah api sekitar 14,5 meter, sehingga total Monas 132 meter. Pelataran observasi berada pada 115 meter.' },
      { q: 'Apakah cawan Monas terbuka untuk umum?', a: 'Sebagian ruang di dalam cawan, seperti museum, dapat diakses pengunjung. Jam dan ketersediaan ruang dikonfirmasikan ke pengelola.' },
    ],
    related: ['/arsitektur', 'sejarah-pembangunan-monumen-nasional', 'museum-sejarah-nasional-jakarta', '/sejarah'],
    ready: true,
  },
  'museum-sejarah-nasional-jakarta': {
    slug: 'museum-sejarah-nasional-jakarta',
    group: 'wisata',
    navLabel: 'Museum Sejarah',
    title: 'Museum Sejarah Nasional di Monas: Koleksi & Cara Berkunjung',
    description: 'Museum Sejarah Nasional berada di dalam cawan Monas. Catatan tentang koleksi, akses dari dasar tugu, dan hal yang perlu dikonfirmasi sebelum berkunjung.',
    h1: 'Museum Sejarah Nasional di dalam Monas',
    lead: 'Museum Sejarah Nasional menempati ruang di dalam cawan Monas. Halaman ini merangkum posisinya, koleksi yang lazim dipamerkan, dan tips berkunjung.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Lokasi museum di dalam cawan',
        paragraphs: [
          'Museum berada di dasar tugu (cawan), bagian dari kompleks Monas. Akses menuju museum berbeda dengan pelataran puncak; konfirmasikan jalur masuk yang aktif.',
        ],
        callout: 'Panduan ini tidak memverifikasi jam dan tarif museum saat ini. Konfirmasikan ke UPK Monas atau kanal resmi.',
      },
      {
        heading: 'Koleksi yang lazim dipamerkan',
        bullets: [
          'Narasi sejarah nasional, termasuk periode perjuangan kemerdekaan.',
          'Ruang Kemerdekaan yang merangkum momen proklamasi.',
          'Benda dan diorama yang mendukung penceritaan sejarah Indonesia.',
        ],
      },
      {
        heading: 'Tips berkunjung',
        bullets: [
          'Pisahkan rencana museum dari rencana naik ke puncak agar tidak salah memilih tiket.',
          'Datang pagi hari untuk menghindari antrean pada akhir pekan.',
          'Konfirmasikan jam operasional museum karena dapat berbeda dengan jam puncak.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana Museum Sejarah Nasional di Monas berada?', a: 'Museum berada di dalam cawan (dasar tugu) Monas. Aksesnya terpisah dari lift pelataran puncak; konfirmasikan jalur masuk yang aktif ke pengelola.' },
      { q: 'Apakah tiket museum Monas sama dengan tiket puncak?', a: 'Tidak otomatis. Tiket museum/cawan dan tiket pelataran puncak adalah produk berbeda; konfirmasikan cakupannya di loket resmi.' },
      { q: 'Apa saja koleksi Museum Sejarah Nasional?', a: 'Koleksi lazim mencakup narasi sejarah nasional, Ruang Kemerdekaan, dan diorama pendukung. Detail pameran dapat berubah; cek kanal resmi.' },
      { q: 'Berapa jam buka Museum Sejarah Nasional?', a: 'Panduan ini tidak memverifikasi jam saat ini. Konfirmasikan ke UPK Monas atau kanal resmi DKI Jakarta pada tanggal kunjungan.' },
    ],
    related: ['arsitektur-dan-makna-filosofis-cawan-monas', '/sejarah', '/sekitar', 'harga-tiket-masuk-monas'],
    ready: true,
  },
  'taman-medan-merdeka-sejarah': {
    slug: 'taman-medan-merdeka-sejarah',
    group: 'sejarah',
    navLabel: 'Taman Medan Merdeka',
    title: 'Sejarah Taman Medan Merdeka: Dari Koningsplein ke Ruang Publik',
    description: 'Lapangan Medan Merdeka mengelilingi Monas. Pelajari sejarahnya dari masa kolonial (Koningsplein) hingga fungsinya sebagai ruang publik Jakarta hari ini.',
    h1: 'Sejarah Taman Medan Merdeka',
    lead: 'Monas berdiri di tengah Lapangan Medan Merdeka. Ruang terbuka ini punya sejarah panjang, dari lapangan era kolonial hingga taman publik yang mengelilingi monumen hari ini.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Masa kolonial: Koningsplein',
        paragraphs: [
          'Kawasan ini dikenal sebagai Koningsplein pada masa kolonial—lapangan terbuka di pusat kota. Bentuk ruang terbuka di pusat kota sudah ada jauh sebelum Monas dibangun.',
        ],
        callout: 'Narasi sejarah kawasan merangkum bacaan umum dari sumber terbuka; detail tahun dapat diverifikasi pada arsip kota Jakarta.',
      },
      {
        heading: 'Setelah kemerdekaan',
        paragraphs: [
          'Setelah Indonesia merdeka, lapangan ini bertransformasi menjadi ruang publik nasional. Pembangunan Monas sejak 1961 menjadikannya titik pusat memori kemerdekaan.',
        ],
      },
      {
        heading: 'Medan Merdeka hari ini',
        bullets: [
          'Lapangan mengelilingi Monas dan menjadi ruang rekreasi serta kegiatan warga.',
          'Beberapa sisi digunakan untuk parkir dan akses menuju kawasan Monas.',
          'Taman menjadi penghubung antara monumen dan kawasan sekitarnya.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa nama lapangan di sekitar Monas?', a: 'Lapangan yang mengelilingi Monas bernama Medan Merdeka. Pada masa kolonial kawasan ini dikenal sebagai Koningsplein.' },
      { q: 'Apakah Medan Merdeka gratis untuk dikunjungi?', a: 'Panduan ini tidak memverifikasi kebijakan akses taman saat ini. Konfirmasikan ke pengelola kawasan pada tanggal kunjungan.' },
      { q: 'Apa hubungan Monas dengan Medan Merdeka?', a: 'Monas berdiri di tengah Lapangan Medan Merdeka; lapangan menjadi ruang terbuka yang mengelilingi monumen.' },
      { q: 'Bolehkah berolahraga di sekitar Monas?', a: 'Kawasan sekitar Monas lazim digunakan untuk jalan santai dan rekreasi. Perhatikan pengumuman acara atau penutupan sementara dari pengelola.' },
    ],
    related: ['sejarah-pembangunan-monumen-nasional', '/sejarah', '/sekitar', 'biaya-parkir-dan-akses-kendaraan-monas'],
    ready: true,
  },
  'relief-sejarah-indonesia-di-monas': {
    slug: 'relief-sejarah-indonesia-di-monas',
    group: 'sejarah',
    navLabel: 'Relief Monas',
    title: 'Relief Sejarah Indonesia di Monas: Diorama & Lukisan Dinding',
    description: 'Monas memajang diorama dan relief sejarah Indonesia di dalam cawan. Catatan tentang isi narasi, lokasi, dan cara melihatnya saat berkunjung.',
    h1: 'Relief & Diorama Sejarah Indonesia di Monas',
    lead: 'Di dalam cawan Monas, pengunjung dapat menemukan diorama dan lukisan dinding yang menceritakan sejarah Indonesia. Halaman ini merangkum apa yang lazim dipamerkan.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Narasi di dalam cawan',
        paragraphs: [
          'Obelisk dilapisi marmer dan dihiasi relief sejarah; di dalam cawan terdapat diorama yang menceritakan perjalanan bangsa. Ini menjadi lapisan penceritaan di bawah pelataran puncak.',
        ],
      },
      {
        heading: 'Apa yang lazim dipamerkan',
        bullets: [
          'Diorama perjuangan dan momen-momen penting sejarah Indonesia.',
          'Lukisan dinding atau relief yang mendukung narasi kemerdekaan.',
          'Ruang Kemerdekaan sebagai bagian dari penceritaan.',
        ],
        callout: 'Detail pameran dapat berubah; panduan ini merangkum bacaan umum dari sumber terbuka.',
      },
      {
        heading: 'Cara menikmati saat berkunjung',
        bullets: [
          'Gabungkan dengan museum di dalam cawan dalam satu kunjungan.',
          'Pisahkan waktu untuk diorama sebelum antrean lift puncak.',
          'Konfirmasikan ruang yang terbuka pada hari kunjungan.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Monas punya diorama sejarah?', a: 'Ya, di dalam cawan Monas terdapat diorama dan relief yang menceritakan sejarah Indonesia. Konfirmasikan ruang yang terbuka ke pengelola.' },
      { q: 'Di mana relief sejarah Monas berada?', a: 'Relief dan diorama berada di dalam cawan (dasar tugu), bersama museum dan Ruang Kemerdekaan.' },
      { q: 'Apakah melihat diorama butuh tiket terpisah?', a: 'Tiket museum/cawan dan tiket pelataran puncak berbeda. Konfirmasikan cakupan tiket di loket resmi.' },
      { q: 'Apa bahasa visual di Monas?', a: 'Monas menggunakan marmer dan relief sejarah serta lidah api perunggu berlapis emas sebagai elemen visual utamanya.' },
    ],
    related: ['museum-sejarah-nasional-jakarta', 'arsitektur-dan-makna-filosofis-cawan-monas', '/sejarah', '/arsitektur'],
    ready: true,
  },

  // C. Kuliner & kafe
  'kuliner-legendaris-dekat-monas-jakarta-pusat': {
    slug: 'kuliner-legendaris-dekat-monas-jakarta-pusat',
    group: 'kuliner',
    navLabel: 'Kuliner legendaris',
    title: 'Kuliner Legendaris di Sekitar Monas: Citarasa Jakarta Pusat',
    description: 'Catatan kuliner di sekitar Monas: soto Betawi, gado-gado, dan hidangan khas lainnya di kawasan Gambir, Menteng, dan sekitar Lapangan Merdeka.',
    h1: 'Kuliner Legendaris di Sekitar Monas',
    lead: 'Kawasan Jakarta Pusat di sekitar Monas menyimpan citarasa lama: soto Betawi, gado-gado, dan hidangan khas Betawi yang sudah puluhan tahun berdiri. Halaman ini merangkum area dan jenis hidangan yang kerap dicari pengunjung.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Kawasan Gambir & sekitar Lapangan Merdeka',
        paragraphs: [
          'Warung dan rumah makan khas daerah berada di sekitar Gambir, Abdul Muis, dan Petojo. Banyak yang sudah berdiri lama dan dikenal warga lokal.',
        ],
        bullets: [
          'Hidangan berkuah seperti <strong>soto Betawi</strong> dan sop dengan cita rasa rumah.',
          'Gado-gado serta pecel sebagai pilihan sayur bersaus kacang.',
          'Jajanan cepat di sisi selatan kawasan, dekat area parkir IRTI.',
        ],
        callout: 'Panduan ini tidak menunjuk satu penyedia. Konfirmasikan menu, harga, dan jam buka ke tempat terkait pada hari kunjungan.',
      },
      {
        heading: 'Arah Menteng & Jl. Thamrin',
        paragraphs: [
          'Restoran keluarga dan kafe berjejer di arah Menteng dan sepanjang Jl. Thamrin, cocok untuk makan setelah mengunjungi Monas.',
        ],
        bullets: [
          'Restoran dengan menu Indonesia dan internasional untuk grup.',
          'Kafe modern untuk istirahat sejenak di tengah jalan kota.',
        ],
      },
      {
        heading: 'Tips memilih tempat makan',
        bullets: [
          'Pastikan daftar harga terlihat sebelum memesan.',
          'Perhatikan ketersediaan tempat duduk pada akhir pekan dan hari libur.',
          'Tanyakan kehalalan dan bahan jika Anda memiliki kebutuhan khusus.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa makanan khas di sekitar Monas?', a: 'Hidangan khas Betawi seperti soto Betawi, gado-gado, dan aneka jajanan khas Jakarta Pusat banyak ditemukan di sekitar Gambir, Menteng, dan Lapangan Merdeka.' },
      { q: 'Di mana area kuliner dekat Monas?', a: 'Kawasan Gambir, Abdul Muis, Petojo, serta arah Menteng dan Jl. Thamrin menawarkan pilihan warung, rumah makan, dan kafe.' },
      { q: 'Apakah ada pujasera di sekitar Monas?', a: 'Pilihan pujasera dan jajanan cepat tersedia di sisi selatan kawasan, dekat area parkir IRTI. Konfirmasikan ketersediaan pada hari kunjungan.' },
      { q: 'Apakah aman makan di gerobak sekitar Monas?', a: 'Pada akhir pekan, gerobak makanan sering berjejer di titik ramai. Pastikan makanan matang, daftar harga jelas, dan kondisi higienis sebelum memesan.' },
    ],
    related: ['/sekitar', 'makanan-khas-betawi-dekat-monas', 'tempat-makan-keluarga-sekitar-gambir-jakarta', 'street-food-malam-hari-sekitar-monas'],
    ready: true,
  },
  'kafe-aesthetic-dekat-monas-untuk-nongkrong': {
    slug: 'kafe-aesthetic-dekat-monas-untuk-nongkrong',
    group: 'kuliner',
    navLabel: 'Kafe nongkrong',
    title: 'Kafe untuk Nongkrong di Sekitar Monas: Menteng & Thamrin',
    description: 'Rekomendasi area kafe di sekitar Monas: Menteng dan Jl. Thamrin, cocok untuk istirahat, kerja jarak jauh, atau ngobrol setelah mengunjungi Monas.',
    h1: 'Kafe untuk Nongkrong di Sekitar Monas',
    lead: 'Setelah berjalan di sekitar Monas, banyak pengunjung mencari kafe untuk istirahat. Kawasan Menteng dan sepanjang Jl. Thamrin menawarkan pilihan kafe dengan suasana tenang.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Kawasan Menteng',
        paragraphs: [
          'Menteng punya banyak kafe yang nyaman untuk duduk lama, bekerja jarak jauh, atau sekadar ngobrol. Suasana teduh dan rindang menjadi daya tarik utama.',
        ],
        bullets: [
          'Kafe dengan ruang duduk luas dan colokan untuk laptop.',
          'Suasana jalan yang teduh, cocok untuk pagi hingga sore.',
        ],
        callout: 'Panduan ini tidak menunjuk satu nama kafe. Konfirmasikan jam buka, ketersediaan tempat duduk, dan fasilitas ke kafe terkait.',
      },
      {
        heading: 'Sepanjang Jl. Thamrin',
        paragraphs: [
          'Jl. Thamrin dan area sekitarnya menyediakan kafe modern, termasuk rantai dan kedai kopi independen, mudah dijangkau dari arah Monas.',
        ],
        bullets: [
          'Pilihan kopi dan minuman non-kopi untuk segala selera.',
          'Lokasi strategis untuk melanjutkan perjalanan ke titik lain di pusat kota.',
        ],
      },
      {
        heading: 'Tips nongkrong nyaman',
        bullets: [
          'Datang di luar jam sibuk bila ingin tempat duduk mudah.',
          'Cek ketersediaan Wi-Fi dan colokan bila butuh bekerja.',
          'Perhatikan jam operasional karena beberapa kafe tutup lebih awal.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana kafe dekat Monas untuk nongkrong?', a: 'Kawasan Menteng dan sepanjang Jl. Thamrin menawarkan banyak pilihan kafe, dari kedai kopi independen hingga rantai, cocok untuk istirahat setelah Monas.' },
      { q: 'Apakah ada kafe di Menteng dengan Wi-Fi?', a: 'Beberapa kafe di Menteng menyediakan Wi-Fi dan colokan untuk kerja jarak jauh. Konfirmasikan fasilitas ke kafe terkait karena setiap tempat berbeda.' },
      { q: 'Kafe buka sampai jam berapa di sekitar Monas?', a: 'Jam operasional bervariasi; sebagian tutup lebih awal. Konfirmasikan ke kafe terkait pada hari kunjungan.' },
      { q: 'Cocokkah kafe sekitar Monas untuk keluarga?', a: 'Banyak kafe di Menteng dan Thamrin ramah keluarga dengan pilihan minuman dan camilan. Pilih tempat dengan ruang duduk memadai.' },
    ],
    related: ['/sekitar', 'kuliner-legendaris-dekat-monas-jakarta-pusat', 'tempat-makan-keluarga-sekitar-gambir-jakarta', 'makanan-khas-betawi-dekat-monas'],
    ready: true,
  },
  'tempat-makan-keluarga-sekitar-gambir-jakarta': {
    slug: 'tempat-makan-keluarga-sekitar-gambir-jakarta',
    group: 'kuliner',
    navLabel: 'Makan keluarga',
    title: 'Tempat Makan Keluarga di Sekitar Gambir & Monas',
    description: 'Pilihan tempat makan untuk keluarga di sekitar Gambir dan Monas: rumah makan dengan menu beragam, area nyaman anak, dan tips memesan.',
    h1: 'Tempat Makan Keluarga di Sekitar Gambir',
    lead: 'Mengunjungi Monas bersama keluarga sering dilanjutkan dengan makan bersama. Kawasan Gambir dan sekitarnya menawarkan rumah makan dengan menu Indonesia yang mudah diterima anak.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Rumah makan di sekitar Gambir',
        paragraphs: [
          'Sekitar Gambir, Abdul Muis, dan Petojo terdapat rumah makan khas daerah serta restoran dengan menu Indonesia dan internasional. Pilih tempat dengan ruang duduk memadai untuk grup.',
        ],
        bullets: [
          'Menu beragam yang mudah diterima anak dan lansia.',
          'Ruang duduk luas untuk rombongan keluarga.',
        ],
        callout: 'Panduan ini tidak menunjuk satu penyedia. Konfirmasikan menu, harga, dan ketersediaan kursi anak ke tempat terkait.',
      },
      {
        heading: 'Memesan untuk rombongan',
        bullets: [
          'Tanyakan paket keluarga atau porsi bersama bila tersedia.',
          'Konfirmasikan waktu tunggu pada akhir pekan dan hari libur.',
          'Perhatikan area parkir bila membawa kendaraan sendiri.',
        ],
      },
      {
        heading: 'Area bermain & kenyamanan',
        paragraphs: [
          'Sebagian restoran di kawasan ini menyediakan area lebih luas, namun ketersediaannya bervariasi. Konfirmasikan fasilitas seperti kursi tinggi atau area bermain ke tempat terkait.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana tempat makan keluarga dekat Monas?', a: 'Kawasan Gambir, Abdul Muis, dan Petojo menawarkan rumah makan khas daerah serta restoran dengan menu Indonesia dan internasional yang cocok untuk keluarga.' },
      { q: 'Apakah ada restoran dengan menu anak di sekitar Gambir?', a: 'Banyak rumah makan menyediakan menu Indonesia yang mudah diterima anak. Konfirmasikan pilihan menu dan kursi anak ke restoran terkait.' },
      { q: 'Amanakah makan di sekitar Gambir bersama anak?', a: 'Kawasan ini umum dikunjungi warga lokal. Pilih tempat dengan ruang duduk nyaman dan perhatikan kebersihan serta daftar harga sebelum memesan.' },
      { q: 'Apakah restoran di Gambir buka saat akhir pekan?', a: 'Sebagian besar buka, namun waktu tunggu bisa lebih lama pada akhir pekan dan hari libur. Konfirmasikan jam buka ke tempat terkait.' },
    ],
    related: ['/sekitar', 'kuliner-legendaris-dekat-monas-jakarta-pusat', 'kafe-aesthetic-dekat-monas-untuk-nongkrong', 'makanan-khas-betawi-dekat-monas'],
    ready: true,
  },
  'makanan-khas-betawi-dekat-monas': {
    slug: 'makanan-khas-betawi-dekat-monas',
    group: 'kuliner',
    navLabel: 'Makanan Betawi',
    title: 'Makanan Khas Betawi Dekat Monas: Soto, Gado-gado & Lainnya',
    description: 'Hidangan khas Betawi di sekitar Monas: soto Betawi, gado-gado, kerak telor, dan citarasa Jakarta Pusat yang patut dicoba.',
    h1: 'Makanan Khas Betawi Dekat Monas',
    lead: 'Betawi adalah akar kuliner Jakarta. Di sekitar Monas dan Jakarta Pusat, hidangan seperti soto Betawi, gado-gado, dan kerak telor dapat ditemukan di warung serta pedagang kaki lima.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Hidangan berkuah: soto Betawi',
        paragraphs: [
          'Soto Betawi dengan kuah santan dan potongan daging menjadi salah satu citarasa paling dikenal. Banyak warung di sekitar Gambir dan Petojo menyajikannya.',
        ],
        bullets: [
          'Kuah santan gurih dengan daging sapi atau jeroan.',
          'Sajian lengkap dengan emping dan acar.',
        ],
      },
      {
        heading: 'Sayur & saus: gado-gado',
        paragraphs: [
          'Gado-gado berisi sayuran rebus dengan saus kacang, sering ditambah lontong, tahu, dan kerupuk. Pilihan ringan namun mengenyangkan.',
        ],
        bullets: [
          'Sayuran segar dengan saus kacang khas.',
          'Bisa ditambah telur atau lontong sesuai selera.',
        ],
        callout: 'Panduan ini tidak menunjuk satu penjual. Konfirmasikan keberadaan dan harga ke pedagang setempat karena ketersediaan bervariasi.',
      },
      {
        heading: 'Jajanan kaki lima',
        paragraphs: [
          'Kerak telor dan jajanan khas lainnya kerap muncul di titik ramai pada akhir pekan. Pastikan makanan matang dan harga jelas sebelum memesan.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa makanan khas Betawi di sekitar Monas?', a: 'Hidangan seperti soto Betawi, gado-gado, dan kerak telor banyak ditemukan di warung serta pedagang kaki lima di sekitar Gambir, Petojo, dan Lapangan Merdeka.' },
      { q: 'Di mana mencoba soto Betawi dekat Monas?', a: 'Warung soto Betawi berada di sekitar Gambir, Abdul Muis, dan Petojo. Konfirmasikan keberadaan dan harga ke warung setempat.' },
      { q: 'Apakah ada gado-gado dekat Monas?', a: 'Ya, gado-gado tersedia di warung dan penjaja di sekitar Lapangan Merdeka. Konfirmasikan saus dan tambahan ke penjual.' },
      { q: 'Apakah kerak telor dijual di sekitar Monas?', a: 'Kerak telor kerap muncul di titik ramai pada akhir pekan. Ketersediaan bervariasi; pastikan makanan matang dan harga jelas.' },
    ],
    related: ['kuliner-legendaris-dekat-monas-jakarta-pusat', '/sekitar', 'tempat-makan-keluarga-sekitar-gambir-jakarta', 'street-food-malam-hari-sekitar-monas'],
    ready: true,
  },
  'street-food-malam-hari-sekitar-monas': {
    slug: 'street-food-malam-hari-sekitar-monas',
    group: 'kuliner',
    navLabel: 'Street food malam',
    title: 'Street Food Malam Hari di Sekitar Monas',
    description: 'Catatan street food malam di sekitar Monas: gerobak, jajanan kaki lima, dan tips memilih hidangan malam yang aman dan enak.',
    h1: 'Street Food Malam Hari di Sekitar Monas',
    lead: 'Malam hari di sekitar Monas menawarkan gerobak dan jajanan kaki lima yang berjejer di titik ramai. Halaman ini merangkum jenis hidangan dan tips memilihnya.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Di mana street food muncul',
        paragraphs: [
          'Pada akhir pekan, gerobak makanan sering berjejer di titik ramai sekitar Lapangan Merdeka dan kawasan Gambir. Hari biasa jumlahnya lebih sedikit.',
        ],
        bullets: [
          'Jajanan cepat seperti sate, siomay, dan gorengan.',
          'Minuman segar dan camilan malam hari.',
        ],
        callout: 'Ketersediaan gerobak sangat bervariasi; panduan ini tidak menunjuk satu penjual tertentu.',
      },
      {
        heading: 'Tips memilih street food',
        bullets: [
          'Pastikan makanan dimasak matang dan disajikan panas.',
          'Daftar harga harus terlihat sebelum memesan.',
          'Pilih penjual dengan antrean warga lokal sebagai tanda kepercayaan.',
          'Perhatikan kebersihan alat dan tempat.',
        ],
      },
      {
        heading: 'Keamanan & kenyamanan malam',
        paragraphs: [
          'Kawasan Monas cukup terang dan ramai pada malam hari, namun tetap jaga barang bawaan. Hindari membeli dari penjual yang tidak jelas sumbernya.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah ada street food malam di sekitar Monas?', a: 'Pada akhir pekan, gerobak dan jajanan kaki lima sering berjejer di titik ramai sekitar Lapangan Merdeka dan Gambir. Ketersediaan bervariasi.' },
      { q: 'Apa jajanan malam di sekitar Monas?', a: 'Sate, siomay, gorengan, dan minuman segar umum ditemukan. Konfirmasikan harga dan kematangan sebelum memesan.' },
      { q: 'Amankah makan street food di Monas malam hari?', a: 'Kawasan ini terang dan ramai, namun tetap jaga barang bawaan dan pilih penjual dengan antrean warga lokal serta makanan matang.' },
      { q: 'Jam berapa street food Monas muncul?', a: 'Biasanya mulai sore hingga malam, lebih banyak pada akhir pekan dan hari libur. Tidak ada jam pasti; bergantung penjual setempat.' },
    ],
    related: ['/sekitar', 'kuliner-legendaris-dekat-monas-jakarta-pusat', 'makanan-khas-betawi-dekat-monas', 'tempat-makan-keluarga-sekitar-gambir-jakarta'],
    ready: true,
  },

  // D. Wisata sekitar
  'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki': {
    slug: 'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki',
    group: 'wisata',
    navLabel: 'Wisata dekat',
    title: 'Tempat Wisata Dekat Monas yang Bisa Ditempuh Jalan Kaki',
    description: 'Pilihan wisata di sekitar Monas yang dapat dijangkau berjalan kaki: Istiqlal, Katedral, Museum Nasional, dan Lapangan Banteng. Konfirmasikan rute dari pintu keluar yang aktif.',
    h1: 'Tempat Wisata Dekat Monas yang Bisa Ditempuh Jalan Kaki',
    lead: 'Monas berada di pusat Jakarta, dekat beberapa tujuan wisata lain. Halaman ini merangkum tempat yang lazim dijangkau berjalan kaki serta tips merencanakan rutenya.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Istiqlal & Katedral',
        paragraphs: [
          'Dua bangunan keagamaan ikonik berseberangan di utara Lapangan Merdeka. Terowongan Silaturahmi menghubungkan halaman Istiqlal dengan Katedral.',
        ],
        bullets: [
          'Masjid Istiqlal: masjid terbesar di Asia Tenggara, dirancang Frederich Silaban, diresmikan 1978.',
          'Katedral Jakarta: gereja neo-Gotik selesai 1901 dengan dua menara kembar.',
        ],
        callout: 'Konfirmasikan akses pengunjung, aturan pakaian, dan penyeberangan pada hari kunjungan; panduan ini tidak menjamin izin masuk.',
      },
      {
        heading: 'Museum Nasional (Gedung Gajah)',
        paragraphs: [
          'Berada di sisi barat Lapangan Merdeka. Dikenal sebagai Gedung Gajah berkat arca gajah hadiah Raja Chulalongkorn 1871. Koleksi etnografi, keramik, tekstil, dan perunggu Nusantara. Umumnya tutup Senin.',
        ],
        bullets: [
          'Konteks sejarah lebih luas bagi kunjungan Monas Anda.',
          'Jam buka dan tarif dapat berubah; cek kanal resmi museum.',
        ],
      },
      {
        heading: 'Lapangan Banteng',
        paragraphs: [
          'Taman kota di sekitar Jakarta Pusat, cocok untuk jalan santai di akhir pekan. Jaraknya lebih jauh dari Monas; konfirmasikan rute berjalan yang aman.',
        ],
        bullets: [
          'Ruang terbuka dengan aktivitas warga pada akhir pekan.',
          'Pertimbangkan transportasi umum bila jarak terasa jauh.',
        ],
      },
      {
        heading: 'Tips merencanakan rute jalan kaki',
        bullets: [
          'Mulai dari Monas pagi hari saat suhu nyaman.',
          'Gunakan pintu keluar yang aktif dan perhatikan penyeberangan.',
          'Konfirmasikan akses setiap tujuan karena jadwal tempat ibadah dan museum berbeda.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa saja wisata dekat Monas yang bisa jalan kaki?', a: 'Istiqlal, Katedral Jakarta, Museum Nasional (Gedung Gajah), dan Lapangan Banteng berada di sekitar Monas. Jarak dan waktu tempuh bergantung pintu keluar Monas yang aktif.' },
      { q: 'Berapa lama jalan kaki dari Monas ke Istiqlal?', a: 'Waktu bervariasi tergantung pintu keluar Monas dan penyeberangan. Konfirmasikan rute serta akses Terowongan Silaturahmi pada hari kunjungan.' },
      { q: 'Apakah Museum Nasional tutup Senin?', a: 'Museum Nasional umumnya tutup Senin, namun jam dan kebijakan dapat berubah; cek kanal resmi museum sebelum berkunjung.' },
      { q: 'Apakah aman jalan kaki di sekitar Monas?', a: 'Kawasan pusat kota relatif ramai dan terang di siang hari. Perhatikan penyeberangan dan kondisi lalu lintas; malam hari tetap jaga barang bawaan.' },
    ],
    related: ['/sekitar', 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi', 'museum-nasional-indonesia-gajah-dekat-monas', 'taman-lapangan-banteng-aktivitas-akhir-pekan'],
    ready: true,
  },
  'masjid-istiqlal-dan-katedral-jakarta-wisata-religi': {
    slug: 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi',
    group: 'wisata',
    navLabel: 'Istiqlal & Katedral',
    title: 'Istiqlal & Katedral Jakarta: Wisata Religi di Seberang Monas',
    description: 'Masjid Istiqlal dan Katedral Jakarta berseberangan di utara Monas. Fakta arsitektur, Terowongan Silaturahmi, dan tips berkunjung religi yang santun.',
    h1: 'Istiqlal & Katedral Jakarta: wisata religi di seberang Monas',
    lead: 'Dua bangunan keagamaan ikonik berdiri berseberangan di utara Lapangan Merdeka. Halaman ini merangkum fakta arsitektur dan etika berkunjung yang santun.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Masjid Istiqlal',
        paragraphs: [
          'Masjid terbesar di Asia Tenggara, dirancang oleh Frederich Silaban dan diresmikan pada 1978. Kubahnya berdiameter 45 meter—penanda tahun Proklamasi.',
        ],
        bullets: [
          'Akses pengunjung, pakaian yang diwajibkan, dan peminjaman perlengkapan perlu dikonfirmasi.',
          'Terowongan Silaturahmi menghubungkan halaman Istiqlal dengan Katedral.',
        ],
        callout: 'Panduan ini tidak menjamin izin masuk atau ketersediaan sarung dan mukena. Konfirmasikan ke pengelola masjid.',
      },
      {
        heading: 'Katedral Jakarta',
        paragraphs: [
          'Gereja neo-Gotik yang selesai dibangun pada 1901 dengan dua menara kembar. Berada tepat berseberangan dengan Istiqlal, menjadi pasangan ikonik toleransi di pusat kota.',
        ],
        bullets: [
          'Konfirmasikan jadwal ibadah, akses wisata, dan aturan pakaian.',
          'Berada di luar waktu misa tidak otomatis berarti pengunjung boleh masuk.',
        ],
      },
      {
        heading: 'Etika berkunjung religi',
        bullets: [
          'Kenakan pakaian sopan tertutup saat memasuki area ibadah.',
          'Hormati waktu ibadah dan jangan mengganggu jalannya kegiatan.',
          'Minta izin sebelum memotret bagian dalam.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa itu Masjid Istiqlal?', a: 'Masjid terbesar di Asia Tenggara, dirancang oleh Frederich Silaban dan diresmikan 1978, dengan kubah berdiameter 45 meter.' },
      { q: 'Bagaimana menghubungkan Istiqlal dan Katedral?', a: 'Terowongan Silaturahmi menghubungkan halaman Istiqlal dengan Katedral di seberang Jalan Katedral. Konfirmasikan akses terowongan pada hari kunjungan.' },
      { q: 'Apakah wisatawan boleh masuk Istiqlal?', a: 'Akses pengunjung umum lazim tersedia, namun panduan ini tidak menjamin izin masuk. Konfirmasikan aturan pakaian dan peminjaman perlengkapan ke pengelola masjid.' },
      { q: 'Apakah Katedral Jakarta tutup pada hari tertentu?', a: 'Katedral dapat ditutup untuk kegiatan ibadah tertentu. Konfirmasikan jadwal ke pengelola gereja sebelum berkunjung.' },
    ],
    related: ['/sekitar', 'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki', 'museum-nasional-indonesia-gajah-dekat-monas', '/sejarah'],
    ready: true,
  },
  'museum-nasional-indonesia-gajah-dekat-monas': {
    slug: 'museum-nasional-indonesia-gajah-dekat-monas',
    group: 'wisata',
    navLabel: 'Museum Nasional',
    title: 'Museum Nasional Indonesia (Gedung Gajah) Dekat Monas',
    description: 'Museum Nasional di sisi barat Lapangan Merdeka, dikenal sebagai Gedung Gajah. Koleksi etnografi, keramik, tekstil, dan perunggu Nusantara.',
    h1: 'Museum Nasional Indonesia (Gedung Gajah)',
    lead: 'Museum Nasional berada di sisi barat Lapangan Merdeka, beberapa menit dari Monas. Dikenal sebagai Gedung Gajah, museum ini memperluas konteks sejarah kunjungan Anda.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Gedung Gajah & sejarah singkat',
        paragraphs: [
          'Nama "Gedung Gajah" berasal dari arca gajah hadiah Raja Chulalongkorn pada 1871. Koleksinya mencakup etnografi, keramik, tekstil, dan perunggu dari seluruh Nusantara.',
        ],
      },
      {
        heading: 'Apa yang dipamerkan',
        bullets: [
          'Etnografi dan benda budaya Nusantara.',
          'Keramik serta tekstil dari berbagai era.',
          'Koleksi perunggu dan artefak sejarah.',
        ],
        callout: 'Detail pameran dapat berubah; panduan ini tidak memverifikasi jam dan tarif saat ini. Cek kanal resmi museum.',
      },
      {
        heading: 'Hubungan dengan Monas',
        paragraphs: [
          'Museum Nasional melengkapi narasi sejarah yang dimulai di Monas. Mengunjungi keduanya dalam satu hari adalah cara mudah memperdalam pemahaman tentang Jakarta dan Indonesia.',
        ],
        bullets: [
          'Umumnya tutup Senin; rencanakan hari kunjungan selain Senin.',
          'Konfirmasikan jam buka dan tarif ke kanal resmi.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana Museum Nasional Indonesia dari Monas?', a: 'Museum Nasional (Gedung Gajah) berada di sisi barat Lapangan Merdeka, beberapa menit berjalan dari Monas.' },
      { q: 'Mengapa disebut Gedung Gajah?', a: 'Nama tersebut berasal dari arca gajah hadiah Raja Chulalongkorn pada 1871 yang berada di halaman museum.' },
      { q: 'Apakah Museum Nasional tutup Senin?', a: 'Museum Nasional umumnya tutup Senin. Konfirmasikan jadwal ke kanal resmi museum sebelum berkunjung.' },
      { q: 'Apakah Museum Nasional gratis?', a: 'Panduan ini tidak memverifikasi tarif saat ini. Konfirmasikan ke kanal resmi museum pada tanggal kunjungan.' },
    ],
    related: ['/sekitar', 'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki', 'museum-sejarah-nasional-jakarta', 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi'],
    ready: true,
  },
  'galeri-nasional-indonesia-seni-rupa': {
    slug: 'galeri-nasional-indonesia-seni-rupa',
    group: 'wisata',
    navLabel: 'Galeri Nasional',
    title: 'Galeri Nasional Indonesia: Seni Rupa di Sekitar Monas',
    description: 'Galeri Nasional Indonesia dekat Monas menampilkan seni rupa modern dan kontemporer Indonesia. Catatan koleksi, akses, dan tips berkunjung.',
    h1: 'Galeri Nasional Indonesia: seni rupa di sekitar Monas',
    lead: 'Galeri Nasional Indonesia menampilkan karya seni rupa modern dan kontemporer. Berada tidak jauh dari Monas, galeri ini menjadi opsi wisata budaya yang tenang.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Tentang galeri',
        paragraphs: [
          'Galeri Nasional Indonesia mengelola koleksi seni rupa, termasuk lukisan dan karya modern Indonesia. Beberapa bangunan bersejarah di kawasan ini digunakan sebagai ruang pamer.',
        ],
        callout: 'Panduan ini tidak memverifikasi jam, tarif, dan pameran saat ini. Konfirmasikan ke kanal resmi galeri.',
      },
      {
        heading: 'Apa yang lazim dipamerkan',
        bullets: [
          'Lukisan dan karya seni rupa modern Indonesia.',
          'Pameran temporer serta program budaya.',
          'Ruang terbuka dan taman sebagai bagian kawasan.',
        ],
      },
      {
        heading: 'Tips berkunjung',
        bullets: [
          'Konfirmasikan pameran yang sedang berlangsung sebelum datang.',
          'Waktu tenang di pagi atau hari kerja biasanya lebih nyaman.',
          'Gabungkan dengan Museum Nasional bila ingin hari budaya penuh.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana Galeri Nasional Indonesia dari Monas?', a: 'Galeri Nasional Indonesia berada di sekitar Jakarta Pusat, tidak jauh dari Monas. Konfirmasikan rute berjalan atau transportasi umum.' },
      { q: 'Apakah Galeri Nasional gratis?', a: 'Panduan ini tidak memverifikasi tarif saat ini. Beberapa pameran dapat berbeda ketentuannya; cek kanal resmi galeri.' },
      { q: 'Apa koleksi Galeri Nasional?', a: 'Galeri menampilkan seni rupa modern dan kontemporer Indonesia, termasuk lukisan serta karya temporer. Detail pameran berubah; cek kanal resmi.' },
      { q: 'Apakah Galeri Nasional buka setiap hari?', a: 'Jam operasional bervariasi dan dapat berbeda pada hari libur. Konfirmasikan jadwal ke kanal resmi galeri.' },
    ],
    related: ['museum-nasional-indonesia-gajah-dekat-monas', '/sekitar', 'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki', 'museum-sejarah-nasional-jakarta'],
    ready: true,
  },
  'taman-lapangan-banteng-aktivitas-akhir-pekan': {
    slug: 'taman-lapangan-banteng-aktivitas-akhir-pekan',
    group: 'wisata',
    navLabel: 'Lapangan Banteng',
    title: 'Lapangan Banteng: Aktivitas Akhir Pekan di Jakarta Pusat',
    description: 'Lapangan Banteng di Jakarta Pusat: sejarah taman kota, aktivitas warga di akhir pekan, dan tips berkunjung dari Monas.',
    h1: 'Lapangan Banteng: aktivitas akhir pekan di Jakarta Pusat',
    lead: 'Tak jauh dari Monas, Lapangan Banteng menjadi ruang terbuka yang ramai di akhir pekan. Halaman ini merangkum sejarah singkat, aktivitas warga, dan cara menjadikannya bagian dari kunjungan Anda.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Sekilas sejarah',
        paragraphs: [
          'Lapangan Banteng berada di Jakarta Pusat dan punya sejarah panjang sebagai ruang terbuka kota. Kawasan ini pernah dikenal pada masa kolonial, lalu dirombak pada era 1960-an dengan penambahan tugu banteng di tengah lapangan.',
        ],
        bullets: [
          'Tugu banteng di tengah lapangan menjadi penanda utama kawasan.',
          'Tata ruang mengelilingi lapangan dengan trotoar untuk pejalan kaki.',
        ],
        callout: 'Narasi sejarah merangkum bacaan umum dari sumber terbuka; detail tahun dapat diverifikasi lebih lanjut pada arsip kota Jakarta.',
      },
      {
        heading: 'Aktivitas warga di akhir pekan',
        bullets: [
          'Senam pagi dan joging menjadi rutinitas warga setempat.',
          'Pedagang kaki lima dan jajanan muncul lebih banyak pada akhir pekan.',
          'Keluarga sering menggunakan ruang terbuka untuk rekreasi santai.',
          'Fotografi jalanan dan pemotretan kasual lazim ditemukan.',
        ],
      },
      {
        heading: 'Menghubungkan dari Monas',
        paragraphs: [
          'Lapangan Banteng berjarak lebih jauh dari Monas dibanding Istiqlal atau Museum Nasional. Banyak pengunjung memadukannya dengan jalan kaki atau transportasi umum, bergantung rute yang diambil.',
        ],
        callout: 'Konfirmasikan rute berjalan yang aman dan kondisi lalu lintas pada hari kunjungan; panduan ini tidak mengukur jarak tempuh pasti.',
      },
      {
        heading: 'Tips berkunjung nyaman',
        bullets: [
          'Datang pagi hari untuk suhu lebih nyaman dan keramaian lebih sepi.',
          'Siapkan air minum dan pelindung matahari bila beraktivitas lama di luar.',
          'Perhatikan barang bawaan karena kawasan cukup ramai pada akhir pekan.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa itu Lapangan Banteng?', a: 'Lapangan Banteng adalah ruang terbuka publik di Jakarta Pusat dengan tugu banteng di tengahnya, kerap digunakan warga untuk rekreasi dan aktivitas sore hari.' },
      { q: 'Aktivitas apa yang bisa dilakukan di Lapangan Banteng akhir pekan?', a: 'Warga umum melakukan senam pagi, joging, rekreasi keluarga, serta menikmati jajanan kaki lima yang lebih banyak muncul pada akhir pekan.' },
      { q: 'Bagaimana ke Lapangan Banteng dari Monas?', a: 'Lapangan Banteng berjarak lebih jauh dari Monas. Anda dapat berjalan kaki melalui jalur pejalan kaki atau menggunakan transportasi umum; konfirmasikan rute terbaik pada hari kunjungan.' },
      { q: 'Apakah ada biaya masuk Lapangan Banteng?', a: 'Sebagai ruang terbuka publik, Lapangan Banteng umumnya dapat diakses tanpa tiket masuk. Panduan ini tidak memverifikasi kebijakan khusus pada acara tertentu; konfirmasikan ke pengelola setempat.' },
    ],
    related: ['tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki', '/sekitar', 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi', '/sejarah'],
    ready: true,
  },

  // E. Rencana perjalanan
  'itinerary-1-hari-wisata-monas-jakarta-pusat': {
    slug: 'itinerary-1-hari-wisata-monas-jakarta-pusat',
    group: 'itinerary',
    navLabel: 'Itinerary 1 hari',
    title: 'Itinerary 1 Hari Wisata Monas & Jakarta Pusat',
    description: 'Rencana perjalanan satu hari di sekitar Monas: museum, pelataran puncak, kuliner Gambir, Istiqlal, dan momen senja.',
    h1: 'Itinerary 1 Hari Wisata Monas & Jakarta Pusat',
    lead: 'Hari penuh di pusat Jakarta bisa dimulai dari Monas lalu meluas ke tempat-tempat di sekitarnya. Halaman ini menyusun urutan yang santai tanpa membuat Anda terburu-buru.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Pagi: mulai dari dasar tugu',
        paragraphs: [
          'Datang saat kawasan baru dibuka memberi suhu lebih nyaman dan keramaian lebih sepi. Gunakan waktu pagi untuk museum dan Ruang Kemerdekaan di dalam cawan sebelum antrean lift puncak panjang.',
        ],
        bullets: [
          'Konfirmasikan jam operasional museum dan loket sebelum membeli tiket.',
          'Pisahkan rencana museum dari rencana naik ke puncak agar tidak salah memilih tiket.',
        ],
      },
      {
        heading: 'Siang: naik ke pelataran puncak & makan siang',
        paragraphs: [
          'Naik ke pelataran puncak setinggi sekitar 115 meter pada siang atau sore hari. Setelah turun, makan siang di sekitar Gambir, Petojo, atau arah Menteng.',
        ],
        bullets: [
          'Hindari antrean lift pada akhir pekan dan hari libur.',
          'Pilih area kuliner yang mudah dijangkau dari pintu keluar Monas yang aktif.',
        ],
      },
      {
        heading: 'Sore: wisata sekitar & senja',
        paragraphs: [
          'Setelah Monas, Anda dapat berjalan ke Istiqlal dan Katedral di utara, atau ke Museum Nasional di sisi barat. Tutup hari dengan momen senja di sekitar Lapangan Medan Merdeka.',
        ],
        callout: 'Akses ke puncak Monas dapat dibatasi oleh cuaca atau acara. Periksa pengumuman resmi bila Anda datang khusus untuk naik ke atas.',
      },
    ],
    faqs: [
      { q: 'Apakah Monas bisa dikunjungi dalam satu hari bersama tempat lain?', a: 'Ya. Satu hari cukup untuk Monas (museum dan puncak) ditambah satu atau dua tujuan di sekitar seperti Istiqlal, Katedral, atau Museum Nasional, asalkan waktu antrean diperhitungkan.' },
      { q: 'Kapan waktu terbaik memulai itinerary Monas?', a: 'Pagi hari setelah pembukaan kawasan umumnya lebih sepi dan nyaman. Hindari akhir pekan bila ingin meminimalkan antrean lift puncak.' },
      { q: 'Apakah itinerary ini cocok untuk keluarga?', a: 'Cocok, namun sesuaikan dengan stamina anak. Bawa air minum, topi, dan rencanakan jeda istirahat di area teduh.' },
      { q: 'Haruskah membeli tiket terlebih dahulu?', a: 'Konfirmasikan kanal pembelian dan kartu yang diterima ke UPK Monas atau kanal resmi DKI Jakarta pada tanggal kunjungan.' },
    ],
    related: ['/tiket', 'jam-buka-monas-dan-waktu-terbaik-kunjung', 'museum-nasional-indonesia-gajah-dekat-monas', 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi', 'kuliner-legendaris-dekat-monas-jakarta-pusat'],
    ready: true,
  },
  'itinerary-setengah-hari-monas-dan-sekitarnya': {
    slug: 'itinerary-setengah-hari-monas-dan-sekitarnya',
    group: 'itinerary',
    navLabel: 'Itinerary 1/2 hari',
    title: 'Itinerary Setengah Hari di Monas & Sekitarnya',
    description: 'Rencana singkat setengah hari: fokus ke Monas atau padukan dengan satu tujuan di sekitar seperti Museum Nasional atau Istiqlal.',
    h1: 'Itinerary Setengah Hari di Monas & Sekitarnya',
    lead: 'Bila waktu terbatas, setengah hari masih cukup menikmati Monas atau memadukannya dengan satu tujuan terdekat. Halaman ini menyusun dua opsi fleksibel.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Opsi A: fokus ke Monas',
        paragraphs: [
          'Gunakan setengah hari hanya di Monas: museum di dalam cawan, lalu naik ke pelataran puncak. Ini memberi waktu santai tanpa harus buru-buru ke tempat lain.',
        ],
        bullets: [
          'Datang pagi untuk menghindari antrean lift.',
          'Konfirmasikan jam operasional masing-masing fasilitas.',
        ],
      },
      {
        heading: 'Opsi B: Monas + satu tujuan terdekat',
        paragraphs: [
          'Setelah Monas, lanjut ke Museum Nasional (Gedung Gajah) di sisi barat, atau ke Istiqlal dan Katedral di utara. Pilih satu agar tidak mepet waktu.',
        ],
        bullets: [
          'Museum Nasional umumnya tutup Senin; rencanakan hari lain bila perlu.',
          'Istiqlal dan Katedral berseberangan dan terhubung Terowongan Silaturahmi.',
        ],
      },
      {
        heading: 'Tips hemat waktu',
        bullets: [
          'Tentukan produk tiket Monas sebelum datang agar tidak salah pilih.',
          'Gunakan transportasi umum untuk menghindari mencari parkir.',
          'Perhatikan cuaca karena akses puncak dapat dibatasi.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah setengah hari cukup untuk Monas?', a: 'Cukup bila fokus ke Monas (museum dan puncak). Bila ingin menambah Museum Nasional atau Istiqlal, pilih satu agar waktu tidak mepet.' },
      { q: 'Lebih baik pagi atau sore untuk setengah hari?', a: 'Pagi hari umumnya lebih sepi dan nyaman. Sore hari cocok untuk panorama dari puncak, namun antrean lift bisa lebih panjang.' },
      { q: 'Bisakah naik puncak dan museum dalam setengah hari?', a: 'Bisa. Konfirmasikan jam operasional keduanya dan pisahkan waktu museum sebelum antrean lift puncak.' },
      { q: 'Bagaimana kalau hari Senin?', a: 'Beberapa fasilitas seperti Museum Nasional umumnya tutup Senin. Konfirmasikan jadwal sebelum menyusun rencana.' },
    ],
    related: ['itinerary-1-hari-wisata-monas-jakarta-pusat', 'jam-buka-monas-dan-waktu-terbaik-kunjung', 'cara-ke-monas-naik-krl-transjakarta-mrt', '/tiket'],
    ready: true,
  },
  'alternatif-wisata-indoor-saat-hujan-dekat-monas': {
    slug: 'alternatif-wisata-indoor-saat-hujan-dekat-monas',
    group: 'itinerary',
    navLabel: 'Wisata indoor hujan',
    title: 'Alternatif Wisata Indoor Saat Hujan di Sekitar Monas',
    description: 'Bila hujan, pilih museum dan ruang pamer di dalam kawasan Monas dan sekitarnya: Museum Sejarah Nasional, Museum Nasional, dan Galeri Nasional.',
    h1: 'Alternatif Wisata Indoor Saat Hujan di Sekitar Monas',
    lead: 'Hujan tidak harus menggagalkan kunjungan. Beberapa ruang indoor di sekitar Monas menjadi pilihan nyaman untuk tetap menikmati wisata budaya.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Di dalam cawan Monas',
        paragraphs: [
          'Museum Sejarah Nasional dan Ruang Kemerdekaan berada di dalam cawan (dasar tugu), sehingga kunjungan ke sana tidak bergantung cuaca luar.',
        ],
        bullets: [
          'Cocok sebagai langkah pertama sebelum atau sebagai pengganti naik puncak.',
          'Konfirmasikan jam dan akses museum ke pengelola.',
        ],
      },
      {
        heading: 'Museum Nasional (Gedung Gajah)',
        paragraphs: [
          'Berada di sisi barat Lapangan Meddeka, Museum Nasional menampilkan etnografi, keramik, tekstil, dan perunggu Nusantara. Ruang indoor yang luas untuk menghabiskan waktu hujan.',
        ],
        callout: 'Umumnya tutup Senin; konfirmasikan jadwal dan tarif ke kanal resmi museum.',
      },
      {
        heading: 'Galeri Nasional Indonesia',
        paragraphs: [
          'Galeri Nasional menampilkan seni rupa modern dan kontemporer Indonesia. Pameran temporer menjadi variasi yang tenang saat cuaca kurang mendukung.',
        ],
        callout: 'Panduan ini tidak memverifikasi jam, tarif, dan pameran saat ini. Konfirmasikan ke kanal resmi galeri.',
      },
      {
        heading: 'Tips wisata saat hujan',
        bullets: [
          'Bawa payung atau jas hujan untuk transit antarruang.',
          'Gunakan transportasi umum agar tidak parkir jauh.',
          'Konfirmasikan apakah akses puncak dibatasi saat hujan deras.',
        ],
      },
    ],
    faqs: [
      { q: 'Apa alternatif indoor di Monas saat hujan?', a: 'Museum Sejarah Nasional dan Ruang Kemerdekaan di dalam cawan Monas dapat dikunjungi tanpa bergantung cuaca luar. Museum Nasional dan Galeri Nasional di sekitar juga menjadi opsi indoor.' },
      { q: 'Apakah lift puncak Monas tutup saat hujan?', a: 'Akses puncak dapat dibatasi oleh cuaca, perawatan, atau acara khusus. Periksa pengumuman resmi bila Anda datang khusus untuk naik ke atas.' },
      { q: 'Apakah Museum Nasional buka saat hujan?', a: 'Sebagai ruang indoor, Museum Nasional dapat dikunjungi saat hujan, namun umumnya tutup Senin. Konfirmasikan jadwal ke kanal resmi.' },
      { q: 'Bolehkah bawa payung ke dalam museum?', a: 'Setiap museum punya kebijakan penyimpanan barang berbeda. Konfirmasikan ke pengelola saat tiba di lokasi.' },
    ],
    related: ['museum-sejarah-nasional-jakarta', 'museum-nasional-indonesia-gajah-dekat-monas', 'galeri-nasional-indonesia-seni-rupa', 'jam-buka-monas-dan-waktu-terbaik-kunjung'],
    ready: true,
  },
  'panduan-wisata-monas-untuk-keluarga-dan-anak': {
    slug: 'panduan-wisata-monas-untuk-keluarga-dan-anak',
    group: 'itinerary',
    navLabel: 'Wisata keluarga',
    title: 'Panduan Wisata Monas untuk Keluarga & Anak',
    description: 'Tips berkunjung Monas bersama anak: stroller, istirahat, museum, ruang terbuka, makan keluarga di Gambir, dan keamanan.',
    h1: 'Panduan Wisata Monas untuk Keluarga & Anak',
    lead: 'Monas bisa menjadi kunjungan keluarga yang menyenangkan bila direncanakan dengan baik. Halaman ini merangkum hal yang perlu diperhatikan orang tua.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Persiapan sebelum berangkat',
        paragraphs: [
          'Siapkan air minum, topi, tabir surya, dan pakaian nyaman. Bawa kebutuhan anak seperti stroller bila diperlukan.',
        ],
        bullets: [
          'Konfirmasikan jam operasional dan produk tiket sebelum membeli.',
          'Pisahkan rencana museum dan puncak agar tidak terburu-buru.',
        ],
      },
      {
        heading: 'Aktivitas ramah anak',
        bullets: [
          'Ruang terbuka di sekitar Monas cocok untuk berjalan santai bersama anak.',
          'Museum di dalam cawan memperkenalkan sejarah dengan cara visual.',
          'Hindari antrean lift puncak yang panjang pada akhir pekan.',
        ],
        callout: 'Kapasitas lift puncak diatur petugas; konfirmasikan ketersediaan bila membawa balita.',
      },
      {
        heading: 'Makan & istirahat',
        paragraphs: [
          'Kawasan Gambir, Abdul Muis, dan Petojo menawarkan rumah makan keluarga dengan menu Indonesia yang mudah diterima anak. Pilih tempat dengan ruang duduk memadai.',
        ],
      },
      {
        heading: 'Keamanan & kenyamanan',
        bullets: [
          'Jaga anak di titik ramai dan perhatikan penyeberangan jalan.',
          'Gunakan pintu keluar yang aktif dan ramah pejalan kaki.',
          'Siapkan waktu istirahat di area teduh saat siang panas.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Monas ramah anak?', a: 'Ya, ruang terbuka dan museum di dalam cawan dapat dijadikan kunjungan keluarga. Sesuaikan durasi dengan stamina anak dan sediakan jeda istirahat.' },
      { q: 'Apakah boleh bawa stroller ke Monas?', a: 'Stroller umumnya dapat dibawa, namun akses lift puncak diatur petugas dan kapasitas terbatas. Konfirmasikan ke pengelola saat tiba.' },
      { q: 'Di mana makan keluarga dekat Monas?', a: 'Kawasan Gambir, Abdul Muis, dan Petojo menawarkan rumah makan dengan menu Indonesia yang mudah diterima anak. Konfirmasikan ketersediaan kursi anak ke tempat terkait.' },
      { q: 'Apakah aman berjalan dengan anak di sekitar Monas?', a: 'Kawasan pusat kota ramai di siang hari; jaga anak saat menyeberang dan gunakan rute pejalan kaki yang aktif.' },
    ],
    related: ['/tiket', 'tempat-makan-keluarga-sekitar-gambir-jakarta', 'itinerary-setengah-hari-monas-dan-sekitarnya', 'akses-disabilitas-dan-fasilitas-umum-monas'],
    ready: true,
  },
  'tips-fotografi-dan-spot-sunset-terbaik-monas': {
    slug: 'tips-fotografi-dan-spot-sunset-terbaik-monas',
    group: 'itinerary',
    navLabel: 'Fotografi & sunset',
    title: 'Tips Fotografi & Spot Sunset Terbaik di Monas',
    description: 'Tips memotret Monas: panorama dari pelataran puncak, refleksi di taman, dan momen senja di sekitar Lapangan Medan Merdeka.',
    h1: 'Tips Fotografi & Spot Sunset Terbaik di Monas',
    lead: 'Monas menawarkan sudut foto dari dekat hingga dari ketinggian. Halaman ini merangkum waktu terbaik dan titik yang lazim dipakai pengunjung.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Dari pelataran puncak',
        paragraphs: [
          'Naik ke pelataran puncak setinggi sekitar 115 meter memberi panorama Jakarta dari atas. Waktu menjelang sore sering jadi momen favorit untuk memotret cakrawala kota.',
        ],
        bullets: [
          'Konfirmasikan jam akses puncak karena dapat dibatasi cuaca.',
          'Hindari antrean lift pada akhir pekan bila ingin waktu tenang.',
        ],
      },
      {
        heading: 'Dari taman & danau',
        paragraphs: [
          'Ruang terbuka di sekitar Monas, termasuk area danau, memberi refleksi tugu dan sudut foto yang tenang. Pagi hari umumnya lebih sepi untuk pemotretan.',
        ],
      },
      {
        heading: 'Momen senja',
        paragraphs: [
          'Senja di sekitar Lapangan Medan Merdeka menangkap cahaya keemasan di tugu. Berdiri agak jauh dari dasar tugu memberi framing utuh.',
        ],
        callout: 'Waktu senja bervariasi per musim; pantau prakiraan untuk merencanakan.',
      },
      {
        heading: 'Etika & tips praktis',
        bullets: [
          'Gunakan lensa lebar untuk memuat tugu dari dekat.',
          'Tripod umumnya membantu di cahaya redup; konfirmasikan aturan di area publik.',
          'Jaga barang bawaan karena kawasan ramai pada senja akhir pekan.',
        ],
      },
    ],
    faqs: [
      { q: 'Di mana spot foto Monas terbaik?', a: 'Pelataran puncak untuk panorama atas, taman dan area danau untuk refleksi, serta ruang terbuka sekitar Lapangan Medan Merdeka untuk framing utuh tugu.' },
      { q: 'Kapan waktu terbaik memotret Monas?', a: 'Pagi hari lebih sepi untuk foto dasar tugu; menjelang sore dan senja memberi cahaya keemasan serta panorama kota dari puncak.' },
      { q: 'Apakah boleh foto dari puncak Monas?', a: 'Foto umum lazim diperbolehkan, namun penggunaan tripod dan alat tertentu mungkin dibatasi. Konfirmasikan ke pengelola saat di lokasi.' },
      { q: 'Apakah Monas buka saat senja?', a: 'Listing Maps 19 Oktober 2026 menunjukkan Selasa–Minggu 08.00–21.00; namun cakupan tiap fasilitas berbeda. Konfirmasikan jam ke operator pada tanggal kunjungan.' },
    ],
    related: ['jam-buka-monas-dan-waktu-terbaik-kunjung', 'harga-tiket-naik-puncak-monas', '/sekitar', 'taman-lapangan-banteng-aktivitas-akhir-pekan'],
    ready: true,
  },

  // F. Transportasi & logistik
  'cara-ke-monas-naik-krl-transjakarta-mrt': {
    slug: 'cara-ke-monas-naik-krl-transjakarta-mrt',
    group: 'transportasi',
    navLabel: 'Naik KRL/TransJakarta',
    title: 'Cara ke Monas Naik KRL, TransJakarta & MRT',
    description: 'Panduan transportasi umum ke Monas: stasiun KRL Gondangdia & Juanda, koridor TransJakarta, dan MRT Bundaran HI lalu lanjut transfer.',
    h1: 'Cara ke Monas Naik KRL, TransJakarta & MRT',
    lead: 'Monas mudah dijangkau dengan transportasi umum Jakarta. Halaman ini merangkum opsi yang lazim digunakan pengunjung dan titik turun terdekat.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Dengan KRL Commuterline',
        paragraphs: [
          'Stasiun KRL yang kerap dijadikan titik turun menuju Monas antara lain Gondangdia dan Juanda. Dari sana, Anda melanjutkan dengan jalan kaki atau TransJakarta.',
        ],
        callout: 'Nama stasiun dan rute dapat berubah; konfirmasikan jadwal serta titik keluar terdekat pada aplikasi resmi KRL saat hari kunjungan.',
      },
      {
        heading: 'Dengan TransJakarta',
        paragraphs: [
          'Beberapa koridor TransJakarta melintasi atau berhenti di sekitar Lapangan Medan Merdeka. Pilih halte yang paling dekat dengan pintu kawasan yang ingin diakses.',
        ],
        bullets: [
          'Halte di sekitar Monas kerap menjadi titik turun utama.',
          'Konfirmasikan rute koridor yang aktif pada hari kunjungan.',
        ],
      },
      {
        heading: 'Dengan MRT Jakarta',
        paragraphs: [
          'Stasiun MRT Bundaran HI kerap menjadi titik transfer; dari sana Anda dapat melanjutkan dengan TransJakarta atau jalan kaki ke arah Monas.',
        ],
        callout: 'Rute integrasi antarmoda dapat berubah; periksa peta dan tarif transfer pada aplikasi resmi.',
      },
      {
        heading: 'Tips menghindari macet',
        bullets: [
          'Gunakan transportasi umum bila datang dari luar Jakarta Pusat.',
          'Hindari jam sibuk bila membawa banyak barang.',
          'Siapkan waktu ekstra pada akhir pekan dan hari libur.',
        ],
      },
    ],
    faqs: [
      { q: 'Stasiun apa yang paling dekat dengan Monas?', a: 'Stasiun KRL Gondangdia dan Juanda sering dijadikan titik turun menuju Monas, serta halte TransJakarta dan stasiun MRT Bundaran HI sebagai titik transfer. Konfirmasikan rute aktif saat kunjungan.' },
      { q: 'Apakah MRT sampai Monas?', a: 'MRT biasanya digunakan sampai titik transfer seperti Bundaran HI, lalu dilanjutkan dengan TransJakarta atau jalan kaki. Konfirmasikan integrasi rute pada aplikasi resmi.' },
      { q: 'Berapa lama dari stasiun ke Monas?', a: 'Waktu tempuh bervariasi tergantung pintu keluar Monas yang aktif dan penyeberangan. Konfirmasikan rute pejalan kaki yang aman.' },
      { q: 'Apakah lebih baik naik transportasi umum ke Monas?', a: 'Biasanya ya, karena mencari parkir di sekitar Medan Merdeka bisa lama pada jam sibuk dan akhir pekan.' },
    ],
    related: ['stasiun-krl-terdekat-dari-monas', 'rute-jalan-kaki-aman-sekitar-medan-merdeka', '/transportasi', '/tiket'],
    ready: true,
  },
  'stasiun-krl-terdekat-dari-monas': {
    slug: 'stasiun-krl-terdekat-dari-monas',
    group: 'transportasi',
    navLabel: 'Stasiun terdekat',
    title: 'Stasiun KRL Terdekat dari Monas',
    description: 'Stasiun KRL yang lazim dijadikan titik turun menuju Monas: Gondangdia dan Juanda, serta tips lanjutan ke pintu kawasan.',
    h1: 'Stasiun KRL Terdekat dari Monas',
    lead: 'Bagi pengunjung yang menggunakan KRL Commuterline, memilih stasiun turun yang tepat menghemat waktu jalan kaki. Halaman ini merangkum dua titik yang lazim dipakai.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Gondangdia',
        paragraphs: [
          'Stasiun Gondangdia berada di sisi timur Lapangan Medan Merdeka dan kerap dijadikan titik turun menuju Monas. Dari sana Anda dapat berjalan atau menyambung TransJakarta.',
        ],
        bullets: [
          'Cocok bila ingin masuk dari sisi timur atau selatan kawasan.',
          'Perhatikan penyeberangan jalan yang ramai.',
        ],
      },
      {
        heading: 'Juanda',
        paragraphs: [
          'Stasiun Juanda berada di sisi barat laut, dekat arah Istiqlal dan Katedral. Bisa menjadi pilihan bila Anda juga ingin menyambung wisata religi di utara.',
        ],
        bullets: [
          'Dekat dengan Istiqlal dan Katedral Jakarta.',
          'Lanjut dengan jalan kaki ke arah utara Lapangan Medan Merdeka.',
        ],
      },
      {
        heading: 'Tips lanjutan',
        bullets: [
          'Konfirmasikan pintu keluar stasiun yang paling dekat dengan pintu Monas yang ingin diakses.',
          'Gunakan aplikasi resmi KRL untuk jadwal kereta.',
          'Hindari jam sibuk bila membawa anak atau banyak barang.',
        ],
        callout: 'Nama stasiun dan rute KRL dapat berubah; verifikasi pada aplikasi resmi saat hari kunjungan.',
      },
    ],
    faqs: [
      { q: 'Stasiun KRL apa yang paling dekat Monas?', a: 'Gondangdia dan Juanda sering dijadikan titik turun menuju Monas. Pilih yang paling dekat dengan pintu kawasan yang ingin diakses, dan konfirmasikan rute pejalan kaki.' },
      { q: 'Dari Gondangdia ke Monas jauh?', a: 'Gondangdia berada di sisi timur Lapangan Medan Merdeka. Waktu tempuh berjalan bervariasi tergantung pintu keluar yang aktif; konfirmasikan rute yang aman.' },
      { q: 'Dari Juanda bisa langsung ke Istiqlal?', a: 'Ya, Juanda berada dekat arah Istiqlal dan Katedral Jakarta, sehingga cocok bila ingin menyambung wisata religi setelah Monas.' },
      { q: 'Apakah aman jalan kaki dari stasiun ke Monas?', a: 'Kawasan pusat kota ramai di siang hari, namun perhatikan penyeberangan jalan. Gunakan rute pejalan kaki yang aktif dan jaga barang bawaan.' },
    ],
    related: ['cara-ke-monas-naik-krl-transjakarta-mrt', '/transportasi', 'biaya-parkir-dan-akses-kendaraan-monas', 'masjid-istiqlal-dan-katedral-jakarta-wisata-religi'],
    ready: true,
  },
  'pilihan-hotel-terbaik-dekat-monas-untuk-turis': {
    slug: 'pilihan-hotel-terbaik-dekat-monas-untuk-turis',
    group: 'logistik',
    navLabel: 'Hotel dekat Monas',
    title: 'Pilihan Hotel Dekat Monas untuk Turis',
    description: 'Area menginap di sekitar Monas: Sabang & Wahid Hasyim (budget–menengah), Thamrin (bisnis), dan Gajah Mada (menengah). Konfirmasikan ketersediaan ke pihak hotel.',
    h1: 'Pilihan Hotel Dekat Monas untuk Turis',
    lead: 'Menginap di sekitar Monas memberi akses mudah ke pusat kota. Halaman ini merangkum area menginap yang lazim dipilih turis, tanpa menunjuk satu nama hotel.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Kawasan Sabang & Wahid Hasyim',
        paragraphs: [
          'Area Sabang dan Jl. Wahid Hasyim menawarkan pilihan menginap dari budget hingga menengah, serta dekat kuliner malam dan akses ke Monas.',
        ],
        bullets: [
          'Cocok untuk turis yang ingin akses jalan kaki atau transportasi umum.',
          'Banyak pilihan makan di sekitar Jl. Sabang.',
        ],
      },
      {
        heading: 'Sepanjang Jl. Thamrin',
        paragraphs: [
          'Jl. Thamrin dan sekitarnya menawarkan hotel kelas bisnis dan atas dengan akses langsung ke pusat kota dan titik transfer MRT/TransJakarta.',
        ],
        bullets: [
          'Dekat pusat bisnis dan pusat perbelanjaan.',
          'Akses transportasi umum lebih mudah.',
        ],
      },
      {
        heading: 'Kawasan Gajah Mada & Hayam Wuruk',
        paragraphs: [
          'Ke arah barat, kawasan Gajah Mada dan Hayam Wuruk menawarkan pilihan menginap menengah yang sering lebih terjangkau, dengan akses ke Museum Nasional dan Kota Tua.',
        ],
      },
      {
        heading: 'Tips memilih hotel',
        bullets: [
          'Konfirmasikan harga, ketersediaan kamar, dan fasilitas ke pihak hotel langsung.',
          'Perhatikan jarak ke titik transportasi umum yang Anda pakai.',
          'Bandingkan ulasan tamu terbaru sebelum memesan.',
        ],
        callout: 'Panduan ini tidak menunjuk satu penyedia tertentu. Pilih akomodasi berdasarkan anggaran dan akses yang Anda butuhkan.',
      },
    ],
    faqs: [
      { q: 'Di mana area hotel dekat Monas?', a: 'Area Sabang dan Wahid Hasyim (budget–menengah), sepanjang Thamrin (bisnis), serta Gajah Mada dan Hayam Wuruk (menengah) lazim dipilih turis yang ingin dekat pusat kota.' },
      { q: 'Apakah ada hotel mewah dekat Monas?', a: 'Kawasan Thamrin dan sekitar pusat kota menawarkan pilihan kelas atas. Konfirmasikan ketersediaan dan tarif ke pihak hotel.' },
      { q: 'Hotel mana yang paling dekat Monas?', a: 'Beberapa hotel di sekitar Sabang, Wahid Hasyim, dan Thamrin berjarak dekat dengan Monas. Konfirmasikan jarak aktual dan akses jalan kaki ke hotel terkait.' },
      { q: 'Apakah aman menginap di sekitar Monas?', a: 'Kawasan pusat kota umum dikunjungi turis. Pilih akomodasi dengan ulasan baik dan perhatikan keamanan sekitar seperti biasa.' },
    ],
    related: ['/transportasi', 'cara-ke-monas-naik-krl-transjakarta-mrt', 'kafe-aesthetic-dekat-monas-untuk-nongkrong', 'kuliner-legendaris-dekat-monas-jakarta-pusat'],
    ready: true,
  },
  'rute-jalan-kaki-aman-sekitar-medan-merdeka': {
    slug: 'rute-jalan-kaki-aman-sekitar-medan-merdeka',
    group: 'logistik',
    navLabel: 'Rute jalan kaki',
    title: 'Rute Jalan Kaki Aman di Sekitar Medan Merdeka',
    description: 'Tips berjalan kaki aman di sekitar Monas: keliling Lapangan Medan Merdeka, penyeberangan, dan menyambung Istiqlal, Katedral, serta Museum Nasional.',
    h1: 'Rute Jalan Kaki Aman di Sekitar Medan Merdeka',
    lead: 'Medan Merdeka dapat dijelajahi dengan berjalan kaki bila rute dipilih dengan hati-hati. Halaman ini merangkum titik yang lazim dihubungkan pejalan kaki.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Keliling Lapangan Medan Merdeka',
        paragraphs: [
          'Trotoar mengelilingi lapangan memberi jalur berjalan yang tenang di tengah kota. Pilih sisi yang paling dekat dengan tujuan Anda.',
        ],
        bullets: [
          'Rute ini menghubungkan pintu Monas dengan titik di sekitar lapangan.',
          'Hindari turun ke jalan raya; gunakan penyeberangan resmi.',
        ],
      },
      {
        heading: 'Menyambung ke Istiqlal & Katedral',
        paragraphs: [
          'Dari sisi utara Lapangan Medan Merdeka, Anda dapat menyeberang ke arah Istiqlal dan Katedral. Terowongan Silaturahmi menghubungkan kedua bangunan tersebut.',
        ],
        callout: 'Konfirmasikan akses penyeberangan dan terowongan pada hari kunjungan.',
      },
      {
        heading: 'Menyambung ke Museum Nasional',
        paragraphs: [
          'Dari sisi barat, Museum Nasional (Gedung Gajah) dapat dijangkau dengan berjalan kaki melalui trotoar yang tersedia.',
        ],
      },
      {
        heading: 'Tips keamanan pejalan kaki',
        bullets: [
          'Gunakan penyeberangan resmi dan perhatikan lalu lintas.',
          'Berjalan di siang hari lebih nyaman dan terang.',
          'Jaga barang bawaan di titik ramai.',
          'Konfirmasikan pintu keluar Monas yang aktif agar rute lebih pendek.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah aman jalan kaki mengelilingi Monas?', a: 'Trotoar di sekitar Medan Merdeka umumnya memadai, namun perhatikan penyeberangan jalan dan lalu lintas. Berjalan di siang hari lebih nyaman dan terang.' },
      { q: 'Bisa jalan kaki dari Monas ke Istiqlal?', a: 'Ya, dari sisi utara Lapangan Medan Merdeka Anda dapat menyeberang ke arah Istiqlal dan Katedral. Konfirmasikan akses penyeberangan pada hari kunjungan.' },
      { q: 'Bagaimana ke Museum Nasional jalan kaki dari Monas?', a: 'Museum Nasional (Gedung Gajah) berada di sisi barat lapangan dan dapat dijangkau melalui trotoar. Waktu tempuh bervariasi tergantung pintu keluar Monas.' },
      { q: 'Apakah ada jalur pedestrian khusus?', a: 'Trotoar mengelilingi Medan Merdeka menjadi jalur pejalan kaki utama. Ketersediaan dan kondisinya bervariasi; gunakan rute yang aktif.' },
    ],
    related: ['cara-ke-monas-naik-krl-transjakarta-mrt', 'stasiun-krl-terdekat-dari-monas', 'tempat-wisata-dekat-monas-dalam-jarak-jalan-kaki'],
    ready: true,
  },
  'akses-disabilitas-dan-fasilitas-umum-monas': {
    slug: 'akses-disabilitas-dan-fasilitas-umum-monas',
    group: 'logistik',
    navLabel: 'Akses disabilitas',
    title: 'Akses Disabilitas & Fasilitas Umum di Monas',
    description: 'Catatan fasilitas umum Monas: akses disabilitas, lift ke puncak, toilet, dan area istirahat. Konfirmasikan ketersediaan ke pengelola.',
    h1: 'Akses Disabilitas & Fasilitas Umum di Monas',
    lead: 'Kunjungan yang nyaman bagi semua pengunjung membutuhkan informasi fasilitas yang jelas. Halaman ini merangkum hal yang lazim tersedia dan perlu dikonfirmasi.',
    updated: 'Oktober 2026',
    sections: [
      {
        heading: 'Akses disabilitas',
        paragraphs: [
          'Monas berupaya menyediakan akses bagi pengunjung disabilitas, termasuk jalur dan fasilitas yang memudahkan pergerakan. Detail ketersediaan bervariasi per area.',
        ],
        bullets: [
          'Lift ke pelataran puncak menjadi bagian dari akses vertikal.',
          'Konfirmasikan jalur ramah kursi roda ke pengelola saat tiba.',
        ],
        callout: 'Panduan ini tidak memverifikasi ketersediaan fasilitas disabilitas saat ini. Konfirmasikan ke UPK Monas atau kanal resmi.',
      },
      {
        heading: 'Fasilitas umum',
        bullets: [
          'Toilet umum tersedia di area kawasan; lokasinya bervariasi.',
          'Area istirahat dan tempat duduk di ruang terbuka membantu pengunjung.',
          'Titik pertolongan pertama atau pos pengelola dapat ditanyakan di loket.',
        ],
      },
      {
        heading: 'Tips kunjungan inklusif',
        bullets: [
          'Datang di luar jam sibuk untuk ruang gerak lebih leluasa.',
          'Konfirmasikan kapasitas lift bagi pengunjung dengan kursi roda.',
          'Siapkan waktu ekstra untuk pergerakan antarfasilitas.',
        ],
      },
    ],
    faqs: [
      { q: 'Apakah Monas aksesibel bagi disabilitas?', a: 'Monas menyediakan fasilitas akses termasuk lift, namun detail ketersediaan bervariasi per area. Konfirmasikan jalur ramah kursi roda ke pengelola saat kunjungan.' },
      { q: 'Apakah ada toilet umum di Monas?', a: 'Toilet umum tersedia di area kawasan, namun lokasinya bervariasi. Konfirmasikan titik terdekat ke petugas atau loket.' },
      { q: 'Apakah lift puncak bisa dipakai pengunjung disabilitas?', a: 'Lift ke pelataran puncak menjadi akses vertikal utama. Konfirmasikan kapasitas dan ketersediaan ke pengelola saat tiba.' },
      { q: 'Di mana pos pertolongan pertama di Monas?', a: 'Titik pertolongan pertama atau pos pengelola dapat ditanyakan di loket resmi. Panduan ini tidak memverifikasi lokasinya saat ini.' },
    ],
    related: ['/tiket', 'panduan-wisata-monas-untuk-keluarga-dan-anak', 'biaya-parkir-dan-akses-kendaraan-monas'],
    ready: true,
  },
};

export function getTopic(slug: string): Topic | undefined {
  const t = topics[slug];
  return t && t.ready ? t : undefined;
}

export function topicSlugs(): string[] {
  return Object.values(topics)
    .filter((t) => t.ready)
    .map((t) => t.slug);
}

export function labelForLink(slug: string): string {
  if (slug.startsWith('/')) return MAIN_LINKS[slug] ?? slug;
  return topics[slug]?.navLabel ?? slug;
}
