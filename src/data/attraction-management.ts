const culturePlan = 'https://dinaskebudayaan.jakarta.go.id/content/unduhlainnya_2025/Rencana-Strategis-Dinas-Kebudayaan-Provinsi-DKI-Jakarta-2023-2026.pdf';
const jakartaCulture = { name: 'Dinas Kebudayaan Provinsi DKI Jakarta', source: culturePlan };

const cityParks = {
  name: 'Dinas Pertamanan dan Hutan Kota Provinsi DKI Jakarta',
  source: 'https://distamhut.jakarta.go.id/v140/t602/a15add399193d816fd0492d78da7d27a',
};
const oldTown = {
  name: 'Unit Pengelola Kawasan Kota Tua',
  source: 'https://www.beritajakarta.id/read/155265/petugas-gabungan-bersihkan-abu-vulkanik-di-kawasan-kota-tua',
};

export const management: Record<string, { name: string; source: string }> = {
  'lapangan-banteng': cityParks,
  'taman-suropati': cityParks,
  'taman-menteng': cityParks,
  'taman-fatahillah': oldTown,
  'jembatan-kota-intan': oldTown,
  'sunda-kelapa': {
    name: 'PT Pelabuhan Indonesia (Persero)',
    source: 'https://pelindo.co.id/download/id-laporan-tahunan-tahun-2025#page=100',
  },
  'museum-joang': jakartaCulture,
  'museum-thamrin': jakartaCulture,
  'museum-tekstil': jakartaCulture,
  'museum-sejarah': jakartaCulture,
  'museum-wayang': jakartaCulture,
  'museum-senirupa': jakartaCulture,
  'museum-bahari': jakartaCulture,
  'taman-ismail-marzuki': {
    name: 'Unit Pengelola Pusat Kesenian Jakarta Taman Ismail Marzuki',
    source: 'https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/LampiranTambahan2022PERGUB0031057_22_Dinas%20Kebudayaan.pdf',
  },
  'museum-nasional': { name: 'Indonesian Heritage Agency', source: 'https://iha.kemenbud.go.id/portfolio/museum-nasional/' },
  'galeri-nasional': { name: 'Indonesian Heritage Agency', source: 'https://iha.kemenbud.go.id/portfolio/galeri-nasional-indonesia/' },
  'museum-bi': { name: 'Bank Indonesia', source: 'https://www.bi.go.id/id/layanan/kunjungan-bi/default.aspx' },
};
