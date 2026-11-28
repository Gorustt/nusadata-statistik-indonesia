// NusaData — data penduduk Indonesia. Semua angka dari BPS; sumber dan tahun
// dicantumkan di setiap tampilan yang memakai data ini.

export const POPULATION = {
  total2024: 281.6, // juta jiwa
  growth2024: 1.11, // persen per tahun
  javaShare2024: 55.93, // persen penduduk tinggal di Pulau Jawa
  density2024: 149, // jiwa per km2
  source:
    'BPS, Hasil Proyeksi Penduduk Interim 2020–2023 (pertengahan tahun/Juni 2024)',
};

/** Jumlah penduduk 2015–2024, juta jiwa. 2020 = Sensus Penduduk. */
export const POPULATION_SERIES = [
  { year: 2015, value: 255.5 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 273.3 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

/** 10 provinsi berpenduduk terbanyak, 2024 (juta jiwa + pangsa nasional). */
export const TOP_PROVINCES_2024 = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.88, island: 'Jawa' },
  { name: 'Jawa Timur', pop: 41.81, share: 14.85, island: 'Jawa' },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.46, island: 'Jawa' },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.54, island: 'Sumatera' },
  { name: 'Banten', pop: 12.43, share: 4.41, island: 'Jawa' },
  { name: 'DKI Jakarta', pop: 10.68, share: 3.79, island: 'Jawa' },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.36, island: 'Sulawesi' },
  { name: 'Lampung', pop: 9.42, share: 3.35, island: 'Sumatera' },
  { name: 'Sumatera Selatan', pop: 8.84, share: 3.14, island: 'Sumatera' },
  { name: 'Riau', pop: 6.73, share: 2.39, island: 'Sumatera' },
];

/** Kepadatan penduduk 2024 (jiwa/km2) — enam provinsi terpadat di Jawa + nasional. */
export const DENSITY_2024 = [
  { name: 'DKI Jakarta', density: 16165 },
  { name: 'Jawa Barat', density: 1359 },
  { name: 'Banten', density: 1329 },
  { name: 'DI Yogyakarta', density: 1186 },
  { name: 'Jawa Tengah', density: 1104 },
  { name: 'Jawa Timur', density: 870 },
  { name: 'Indonesia', density: 149 },
];
