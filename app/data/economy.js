// NusaData — data ekonomi Indonesia. Semua angka dari BPS; sumber dan tahun
// dicantumkan di setiap tampilan yang memakai data ini.

export const GDP = {
  nominal2024: 22139.0, // Rp triliun, harga berlaku
  perCapita2024: 78.6, // Rp juta
  perCapitaUsd2024: 4960.3,
  growth2024: 5.03, // persen (c-to-c)
  source: 'BPS, Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia 2024 (5 Feb 2025)',
};

/** PDB harga berlaku (Rp triliun) dan pertumbuhan (%, c-to-c), 2015–2024. */
export const GDP_SERIES = [
  { year: 2015, nominal: 11526.3, growth: 4.88 },
  { year: 2016, nominal: 12401.7, growth: 5.03 },
  { year: 2017, nominal: 13588.8, growth: 5.07 },
  { year: 2018, nominal: 14838.8, growth: 5.17 },
  { year: 2019, nominal: 15833.9, growth: 5.02 },
  { year: 2020, nominal: 15443.4, growth: -2.07 },
  { year: 2021, nominal: 16976.7, growth: 3.7 },
  { year: 2022, nominal: 19588.4, growth: 5.31 },
  { year: 2023, nominal: 20892.4, growth: 5.05 },
  { year: 2024, nominal: 22139.0, growth: 5.03 },
];

export const POVERTY = {
  rateSep2024: 8.57, // persen
  peopleSep2024: 24.06, // juta jiwa
  source: 'BPS, Berita Resmi Statistik: Profil Kemiskinan di Indonesia, September 2024',
};

/** Tingkat kemiskinan Maret, 2015–2024 (persen). September 2024: 8,57%. */
export const POVERTY_SERIES = [
  { year: 2015, value: 11.22 },
  { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 },
  { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

export const LABOUR = {
  tptAug2024: 4.91, // Tingkat Pengangguran Terbuka, persen
  workingAug2024: 144.64, // juta orang bekerja
  unemployedAug2024: 7.47, // juta orang menganggur
  source: 'BPS, Berita Resmi Statistik: Keadaan Ketenagakerjaan Indonesia, Agustus 2024',
};

/** Tingkat Pengangguran Terbuka Agustus, 2015–2024 (persen). */
export const TPT_SERIES = [
  { year: 2015, value: 6.18 },
  { year: 2016, value: 5.61 },
  { year: 2017, value: 5.5 },
  { year: 2018, value: 5.34 },
  { year: 2019, value: 5.23 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const PRICES = {
  inflation2024: 1.57, // persen (y-on-y, Desember 2024)
  giniSep2024: 0.379, // rasio gini September 2024
  source: 'BPS, Berita Resmi Statistik: Inflasi 2024 (2 Jan 2025); Profil Kemiskinan, September 2024',
};
