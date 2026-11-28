# nusadata-statistik-indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Gorustt/nusadata-statistik-indonesia/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Gorustt/nusadata-statistik-indonesia/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData — situs statistik nasional Indonesia yang berjalan sepenuhnya offline: penduduk, ekonomi, pendidikan, dan kesehatan dari data resmi BPS 2024, dengan grafik SVG, tabel, filter, dan tema gelap/terang.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080 — tidak perlu build step dan tidak perlu internet. Semua data tersimpan di berkas situs (`app/data/`), semua grafik digambar dari data itu (`app/js/charts.js`).

## Isi

- Beranda: ringkasan empat angka utama + grafik tren penduduk 2015–2024.
- Populasi: tren (tab rentang tahun), 10 provinsi terbesar, tabel provinsi dengan filter pulau, kepadatan.
- Ekonomi: PDB nominal vs pertumbuhan (toggle), kemiskinan, tabel 2015–2024.
- Pendidikan: APK/APM menurut jenjang (tab), angka partisipasi sekolah menurut usia, tabel APK/APM.
- Kesehatan: IPM 2020–2024, IPM provinsi tertinggi/terendah (filter), komponen IPM.

Setiap angka mencantumkan sumber dan tahunnya; daftar lengkap sumber ada di halaman beranda (`app/data/sources.js`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=XQQQ-RMWD&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
