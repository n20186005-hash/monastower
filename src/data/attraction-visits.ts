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
