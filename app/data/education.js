// NusaData — data pendidikan Indonesia. Semua angka dari BPS (Susenas Maret 2024
// dan IPM 2024); sumber dan tahun dicantumkan di setiap tampilan.

export const SCHOOLING = {
  hls2024: 13.21, // Harapan Lama Sekolah, tahun
  rls2024: 8.85, // Rata-rata Lama Sekolah penduduk 25+, tahun
  source: 'BPS, Berita Resmi Statistik: Indeks Pembangunan Manusia 2024 (15 Nov 2024)',
};

/** Angka Partisipasi Sekolah 2024 menurut kelompok usia (persen). */
export const APS_2024 = [
  { age: '7–12 tahun', value: 99.56, level: 'SD/MI' },
  { age: '13–15 tahun', value: 98.91, level: 'SMP/MTs' },
  { age: '16–18 tahun', value: 86.04, level: 'SMA/SMK/MA' },
];

/** Angka Partisipasi Kasar menurut jenjang, 2023 vs 2024 (persen). */
export const APK = [
  { level: 'SD/MI/sederajat', y2023: 106.98, y2024: 106.34 },
  { level: 'SMP/MTs/sederajat', y2023: 88.06, y2024: 88.28 },
  { level: 'SMA/SMK/MA/sederajat', y2023: 85.63, y2024: 86.17 },
];

/** Angka Partisipasi Murni menurut jenjang, 2023 vs 2024 (persen). */
export const APM = [
  { level: 'SD/MI/sederajat', y2023: 99.05, y2024: 98.35 },
  { level: 'SMP/MTs/sederajat', y2023: 79.07, y2024: 80.49 },
  { level: 'SMA/SMK/MA/sederajat', y2023: 55.63, y2024: 58.05 },
];

export const PARTICIPATION_SOURCE =
  'BPS, Survei Sosial Ekonomi Nasional (Susenas) Maret 2024';
