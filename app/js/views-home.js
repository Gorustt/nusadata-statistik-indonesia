// NusaData — beranda: ringkasan empat angka utama, grafik penduduk 2015–2024,
// dan kartu menuju tiap topik.

import { lineChart } from './charts.js';
import { fmt1, fmt2, fmtPct, fmtRpTriliun, esc } from './format.js';
import { POPULATION, POPULATION_SERIES } from '../data/population.js';
import { GDP, POVERTY } from '../data/economy.js';
import { HEALTH, HDI_SERIES } from '../data/health.js';
import { SCHOOLING } from '../data/education.js';
import { SOURCES } from '../data/sources.js';

function kpi(label, value, sub, source) {
  return `<article class="kpi">
  <p class="kpi-label">${esc(label)}</p>
  <p class="kpi-value">${value}</p>
  <p class="kpi-sub">${esc(sub)}</p>
  <p class="kpi-source">${esc(source)}</p>
</article>`;
}

function topicCard(href, title, blurb, figure, more) {
  return `<a class="topic-card" href="${href}">
  <h3>${esc(title)}</h3>
  <p>${esc(blurb)}</p>
  <p class="topic-figure">${figure}</p>
  <span class="topic-more">${esc(more)} →</span>
</a>`;
}

export function homeView() {
  const points = POPULATION_SERIES.map((d) => ({ x: String(d.year), y: d.value }));
  const chart = lineChart({
    title: 'Jumlah penduduk Indonesia 2015–2024 (juta jiwa)',
    points,
    formatY: (v) => `${fmt1(v)} jt`,
  });
  const ipm2024 = HDI_SERIES[HDI_SERIES.length - 1].value;
  return `<section class="hero">
  <span class="eyebrow">Data resmi · Tanpa internet</span>
  <h1>Statistik Indonesia,<br>satu tempat.</h1>
  <p class="lede">Penduduk, ekonomi, pendidikan, dan kesehatan Indonesia — angka resmi dari
  Badan Pusat Statistik (BPS), lengkap dengan sumber dan tahunnya. Situs ini bekerja
  sepenuhnya offline: semua data tersimpan di dalam berkas situs.</p>
  <p class="updated">Data terakhir: <strong>2024</strong> · Diperbarui dari rilis BPS 2024–2025</p>
</section>

<section class="kpi-grid" aria-label="Angka utama">
  ${kpi('Penduduk', `${fmt1(POPULATION.total2024)} <small>juta jiwa</small>`, `Tumbuh ${fmtPct(POPULATION.growth2024)} per tahun`, 'BPS, Proyeksi Penduduk 2024')}
  ${kpi('PDB', fmtRpTriliun(GDP.nominal2024), `Tumbuh ${fmtPct(GDP.growth2024)} pada 2024`, 'BPS, Pertumbuhan Ekonomi 2024')}
  ${kpi('IPM', fmt2(ipm2024), 'Kategori tinggi, naik 0,63 poin', 'BPS, IPM 2024')}
  ${kpi('Kemiskinan', fmtPct(POVERTY.rateSep2024), `${fmt1(POVERTY.peopleSep2024)} juta jiwa miskin`, 'BPS, September 2024')}
</section>

<section class="chart-card" aria-label="Grafik penduduk">
  <h3>Penduduk terus bertambah</h3>
  <p>Dari 255,5 juta jiwa pada 2015 menjadi 281,6 juta jiwa pada 2024 — naik 26,1 juta
  jiwa dalam sepuluh tahun. Lebih dari separuhnya (55,93%) tinggal di Pulau Jawa.</p>
  ${chart}
  <p class="source-note">Sumber: <strong>${esc(POPULATION.source)}</strong>; 2020 = Sensus Penduduk.</p>
</section>

<h2>Jelajahi topik</h2>
<section class="topic-grid">
  ${topicCard('#/populasi', 'Populasi', 'Siapa, di mana, dan seberapa padat penduduk Indonesia.', `${fmt1(POPULATION.total2024)} <small>juta jiwa</small>`, 'Lihat populasi')}
  ${topicCard('#/ekonomi', 'Ekonomi', 'PDB, pertumbuhan, kemiskinan, dan lapangan kerja.', `${fmtPct(GDP.growth2024)} <small>pertumbuhan 2024</small>`, 'Lihat ekonomi')}
  ${topicCard('#/pendidikan', 'Pendidikan', 'Partisipasi sekolah dan lama sekolah penduduk.', `${fmt2(SCHOOLING.hls2024)} <small>tahun harapan sekolah</small>`, 'Lihat pendidikan')}
  ${topicCard('#/kesehatan', 'Kesehatan', 'Umur harapan hidup dan pembangunan manusia.', `${fmt2(HEALTH.uhh2024)} <small>tahun umur harapan hidup</small>`, 'Lihat kesehatan')}
</section>

<section class="callout">
  <p><strong>Cara membaca situs ini.</strong> Setiap angka mencantumkan sumber dan tahunnya.
  Grafik digambar dari data yang sama dengan tabel di bawahnya, sehingga angka yang Anda
  lihat di grafik selalu cocok dengan tabelnya.</p>
</section>

<section class="chart-card" aria-label="Sumber data">
  <h3>Sumber data</h3>
  <p>Semua angka di situs ini berasal dari publikasi resmi berikut.</p>
  <ul class="source-list">
  ${SOURCES.map((s) => `<li><strong>${esc(s.title)}</strong> — ${esc(s.publisher)}, ${esc(s.date)}.
  <span>${esc(s.covers)}</span></li>`).join('\n  ')}
  </ul>
</section>`;
}
