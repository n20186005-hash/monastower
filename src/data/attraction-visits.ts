interface VisitDetails {
  address?: string;
  hours?: string;
  price?: string;
  source: string;
  rating?: string;
}

const reviewSource = 'https://dotryvisit.com/jakarta/visit';

const kotaTuaGuide = 'https://www.indonesia.travel/id/id/travel-ideas/heritage/explore-jakarta-kota-tua-today-s-old-batavia';

export const visits: Record<string, VisitDetails> = {
  istiqlal: { address: 'Jl. Taman Wijaya Kusuma, Jakarta Pusat', source: reviewSource, rating: '4,8 dari sekitar 22.300 ulasan' },
  katedral: { address: 'Jl. Katedral No. 7B, Jakarta Pusat', source: reviewSource, rating: '4,8 dari sekitar 15.700 ulasan' },
  'museum-nasional': {
    address: 'Jl. Medan Merdeka Barat No. 12, Jakarta Pusat',
    hours: 'Selasa–Kamis 08.00–18.00 WIB, Jumat–Minggu 08.00–20.00 WIB. Senin tutup.',
    price: 'Pilih tanggal dan kategori pengunjung pada kanal pemesanan museum.',
    source: 'https://linktr.ee/museumnasionalindonesia',
    rating: '4,7 dari sekitar 21.200 ulasan',
  },
  'galeri-nasional': {
    address: 'Jl. Medan Merdeka Timur No. 14, Jakarta Pusat',
    hours: 'Selasa–Kamis 10.00–18.00 WIB, Jumat–Minggu 10.00–20.00 WIB. Senin tutup.',
    price: 'Tiket reguler dewasa Rp50.000, pelajar Rp25.000, warga negara asing Rp150.000, pemegang KITAS Rp50.000.',
    source: 'https://gni.kemenbud.go.id/kunjungi-kami',
  },
  'lapangan-banteng': {
    hours: 'Senin–Jumat 06.00–20.00 WIB, Sabtu–Minggu 06.00–21.00 WIB.',
    price: 'Gratis untuk masuk taman.',
    source: 'https://enjoy.jakarta.go.id/article/taman-lapangan-banteng',
  },
  'taman-ismail-marzuki': {
    hours: 'Kawasan buka setiap hari 08.00–22.00 WIB. Ruang pamer, perpustakaan, dan pertunjukan mengikuti agenda masing-masing.',
    price: 'Masuk kawasan gratis. Tiket pertunjukan dan program berbayar dijual oleh penyelenggara.',
    source: 'https://enjoy.jakarta.go.id/article/taman-ismail-marzuki-pusat-seni-budaya-dan-kreativitas',
  },
  'museum-sumpah-pemuda': {
    hours: 'Selasa–Kamis dan Sabtu–Minggu 08.00–16.00 WIB, Jumat 08.00–16.30 WIB. Senin dan hari libur besar tutup.',
    price: 'Dewasa di atas 12 tahun Rp5.000, anak usia 3–12 tahun Rp3.000, pengunjung asing Rp25.000.',
    source: 'https://muspada.kemenbud.go.id/kunjungan-tiket/',
  },
  'museum-kebangkitan': {
    hours: 'Selasa–Sabtu 08.00–15.30 WIB, Minggu 08.30–15.30 WIB. Senin tutup.',
    price: 'Direktori Kementerian Kebudayaan mencantumkan tiket Rp2.000.',
    source: 'https://museum.kemenbud.go.id/museum/profile/museum%2Bkebangkitan%2Bnasional',
  },
  'museum-joang': {
    hours: 'Selasa–Minggu 08.00–16.00 WIB.',
    source: 'https://mitramuseumjakarta.id/joang',
  },
  'museum-bahari': {
    hours: 'Selasa–Minggu 08.00–17.00 WIB.',
    source: 'https://mitramuseumjakarta.id/bahari',
  },
  'museum-thamrin': {
    address: 'Jl. Kenari II No. 15, Jakarta Pusat',
    hours: 'Selasa–Minggu 09.00–16.00 WIB.',
    source: 'https://www.mitramuseumjakarta.id/mh-thamrin',
  },
  'museum-tekstil': {
    address: 'Jl. KS Tubun No. 2–4, Jakarta Barat',
    hours: 'Selasa–Minggu 09.00–16.00 WIB.',
    price: 'Tiket museum dan sesi membatik dilayani terpisah. Tanyakan biaya lokakarya saat memilih sesi.',
    source: 'https://mitramuseumjakarta.id/tekstil',
  },
  'pantjoran-tea-house': {
    address: 'Jl. Pancoran No. 4–6, Glodok, Jakarta Barat',
    source: 'https://enjoy.jakarta.go.id/article/pantjoran-tea-house',
  },
  'petak-enam': {
    address: 'Jl. Pancoran No. 43, Glodok, Jakarta Barat',
    source: 'https://www.waze.com/id/live-map/directions/id/daerah-khusus-ibukota-jakarta/petak-enam?to=place.ChIJ17q1DVL3aS4Rq1_hvDhpnmk',
  },
  'dharma-bhakti': {
    address: 'Jl. Kemenangan III No. 19, Glodok, Jakarta Barat',
    hours: 'Setiap hari 06.00–16.00 WIB menurut Jakarta Tourism.',
    price: 'Gratis.',
    source: 'https://enjoy.jakarta.go.id/article/vihara-dharma-bhakti-menelusuri-jejak-pecinan-jakarta-sejak-1650',
  },
  'museum-sejarah': {
    hours: 'Selasa–Jumat 09.00–15.00 WIB, Sabtu–Minggu 09.00–20.00 WIB. Senin tutup.',
    price: 'WNI dewasa Rp15.000, pelajar/mahasiswa Rp5.000, WNA Rp50.000.',
    source: kotaTuaGuide,
  },
  'museum-senirupa': {
    hours: 'Selasa–Jumat 09.00–15.00 WIB, Sabtu–Minggu 09.00–20.00 WIB. Senin tutup.',
    price: 'WNI dewasa Rp15.000, pelajar/mahasiswa Rp5.000, WNA Rp50.000.',
    source: kotaTuaGuide,
  },
  'museum-wayang': {
    hours: 'Selasa–Kamis 09.00–15.00 WIB, Jumat 09.00–15.30 WIB, Sabtu–Minggu 09.00–20.00 WIB. Senin tutup.',
    price: 'Panduan Indonesia Travel mencantumkan Rp10.000 pada Selasa–Jumat dan Rp15.000 pada Sabtu–Minggu.',
    source: kotaTuaGuide,
  },
  'museum-bi': {
    address: 'Jl. Pintu Besar Utara No. 3, Jakarta Barat',
    hours: 'Bank Indonesia mencantumkan jadwal kunjungan Selasa–Minggu, 08.00–15.30 WIB. Rombongan mendaftar untuk memilih sesi.',
    price: 'Rp5.000 per orang di lokasi. Pelajar dan mahasiswa yang menunjukkan kartu serta rombongan terverifikasi mendapat tiket gratis.',
    source: 'https://www.bi.go.id/id/layanan/kunjungan-bi/default.aspx',
  },
};

export { reviewSource };
