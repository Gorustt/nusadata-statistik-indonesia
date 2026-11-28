// NusaData — data kesehatan & pembangunan manusia Indonesia. Semua angka dari BPS;
// sumber dan tahun dicantumkan di setiap tampilan yang memakai data ini.

export const HEALTH = {
  uhh2024: 74.15, // Angka Harapan Hidup saat lahir, tahun
  source: 'BPS, Berita Resmi Statistik: Indeks Pembangunan Manusia 2024 (15 Nov 2024)',
};

/** Indeks Pembangunan Manusia Indonesia, 2020–2024. */
export const HDI_SERIES = [
  { year: 2020, value: 72.81 },
  { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

/** Komponen penyusun IPM 2024. */
export const HDI_COMPONENTS_2024 = [
  { name: 'Angka harapan hidup saat lahir', value: '74,15 tahun' },
  { name: 'Harapan lama sekolah', value: '13,21 tahun' },
  { name: 'Rata-rata lama sekolah (25 tahun ke atas)', value: '8,85 tahun' },
  { name: 'Pengeluaran riil per kapita per tahun yang disesuaikan', value: 'Rp12,34 juta' },
];

/** 5 provinsi dengan IPM tertinggi, 2024. */
export const HDI_TOP_PROVINCES = [
  { name: 'DKI Jakarta', value: 84.15 },
  { name: 'DI Yogyakarta', value: 81.62 },
  { name: 'Kepulauan Riau', value: 79.89 },
  { name: 'Kalimantan Timur', value: 78.79 },
  { name: 'Bali', value: 78.63 },
];

/** 3 provinsi dengan IPM terendah, 2024. */
export const HDI_BOTTOM_PROVINCES = [
  { name: 'Papua Barat', value: 67.69 },
  { name: 'Papua Pegunungan', value: 60.25 },
  { name: 'Papua Barat Daya', value: 54.43 },
];
