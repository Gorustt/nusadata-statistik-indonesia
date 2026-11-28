// NusaData — halaman Populasi: tren 2015–2024, 10 provinsi terbanyak, kepadatan.
// Tombol rentang tahun dan filter pulau benar-benar mengubah grafik dan tabel.

import { lineChart, hbarChart } from './charts.js';
import { fmt1, fmtPct, esc } from './format.js';
import { POPULATION, POPULATION_SERIES, TOP_PROVINCES_2024, DENSITY_2024 } from '../data/population.js';

function trendChart(range) {
  const rows = POPULATION_SERIES.filter((d) =>
    range === 'all' ? true : range === 'early' ? d.year <= 2019 : d.year >= 2020);
  return lineChart({
    title: `Jumlah penduduk Indonesia ${rows[0].year}–${rows[rows.length - 1].year} (juta jiwa)`,
    points: rows.map((d) => ({ x: String(d.year), y: d.value })),
    formatY: (v) => `${fmt1(v)} jt`,
  });
}

function provinceRows(island) {
  const rows = TOP_PROVINCES_2024.filter((p) => island === 'Semua' || p.island === island);
  return rows
    .map((p, i) => `<tr><td>${TOP_PROVINCES_2024.indexOf(p) + 1}</td><td>${esc(p.name)}</td><td class="num">${fmt1(p.pop)}</td><td class="num">${fmtPct(p.share)}</td><td>${esc(p.island)}</td></tr>`)
    .join('');
}

function provinceTable(island) {
  return `<div class="table-scroll"><table class="data-table">
  <caption>10 provinsi berpenduduk terbanyak, 2024</caption>
  <thead><tr><th scope="col">#</th><th scope="col">Provinsi</th><th scope="col" class="num">Penduduk (juta)</th><th scope="col" class="num">Pangsa</th><th scope="col">Pulau</th></tr></thead>
  <tbody>${provinceRows(island)}</tbody>
</table></div>
<p class="source-note">Sumber: <strong>${esc(POPULATION.source)}</strong>.</p>`;
}

export function render() {
  const top10 = hbarChart({
    title: '10 provinsi berpenduduk terbanyak, 2024 (juta jiwa)',
    items: TOP_PROVINCES_2024.map((p) => ({ label: p.name, value: p.pop })),
    formatValue: (v) => `${fmt1(v)} jt`,
  });
  const densityRows = DENSITY_2024.map((d) => `<tr><td>${esc(d.name)}</td><td class="num">${d.density.toLocaleString('id-ID')}</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Beranda</a> / Populasi</p>
<section class="page-head"><h1>Populasi</h1>
<p class="lede">281,6 juta jiwa tinggal di Indonesia pada 2024 — negara berpenduduk terbanyak
keempat di dunia. Lebih dari separuhnya tinggal di Pulau Jawa.</p></section>

<section class="kpi-grid" aria-label="Angka utama populasi">
  <article class="kpi"><p class="kpi-label">Penduduk 2024</p><p class="kpi-value">${fmt1(POPULATION.total2024)} <small>juta</small></p><p class="kpi-sub">Naik 2,9 juta dari 2023</p><p class="kpi-source">BPS, Proyeksi Penduduk 2024</p></article>
  <article class="kpi"><p class="kpi-label">Laju tumbuh</p><p class="kpi-value">${fmtPct(POPULATION.growth2024)}</p><p class="kpi-sub">Per tahun, 2024</p><p class="kpi-source">BPS, Proyeksi Penduduk 2024</p></article>
  <article class="kpi"><p class="kpi-label">Di Pulau Jawa</p><p class="kpi-value">${fmtPct(POPULATION.javaShare2024)}</p><p class="kpi-sub">Dari seluruh penduduk</p><p class="kpi-source">Kemendagri &amp; BPS, 2024</p></article>
  <article class="kpi"><p class="kpi-label">Kepadatan</p><p class="kpi-value">${POPULATION.density2024} <small>jiwa/km²</small></p><p class="kpi-sub">Rata-rata nasional 2024</p><p class="kpi-source">BPS, Proyeksi Penduduk 2024</p></article>
</section>

<section class="chart-card">
  <h3>Tren penduduk</h3>
  <div class="filter-row" role="group" aria-label="Rentang tahun">
    <button class="filter-btn" type="button" data-range="all" aria-pressed="true">2015–2024</button>
    <button class="filter-btn" type="button" data-range="early" aria-pressed="false">2015–2019</button>
    <button class="filter-btn" type="button" data-range="late" aria-pressed="false">2020–2024</button>
  </div>
  <div id="pop-trend">${trendChart('all')}</div>
  <p class="source-note">Sumber: <strong>${esc(POPULATION.source)}</strong>; 2020 = Sensus Penduduk.</p>
</section>

<section class="chart-card">
  <h3>Di mana orang Indonesia tinggal</h3>
  <p>Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, Jawa Tengah — menampung
  130 juta jiwa, hampir separuh penduduk Indonesia.</p>
  ${top10}
  <p class="source-note">Sumber: <strong>${esc(POPULATION.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Provinsi terbanyak</h3>
  <div class="filter-row" role="group" aria-label="Filter pulau">
    <button class="filter-btn" type="button" data-island="Semua" aria-pressed="true">Semua</button>
    <button class="filter-btn" type="button" data-island="Jawa" aria-pressed="false">Jawa</button>
    <button class="filter-btn" type="button" data-island="Sumatera" aria-pressed="false">Sumatera</button>
    <button class="filter-btn" type="button" data-island="Sulawesi" aria-pressed="false">Sulawesi</button>
  </div>
  <div id="pop-table">${provinceTable('Semua')}</div>
</section>

<section class="chart-card">
  <h3>Kepadatan: Jawa jauh lebih padat</h3>
  <div class="table-scroll"><table class="data-table">
  <caption>Kepadatan penduduk (jiwa/km²), 2024</caption>
  <thead><tr><th scope="col">Wilayah</th><th scope="col" class="num">Jiwa/km²</th></tr></thead>
  <tbody>${densityRows}</tbody>
  </table></div>
  <p class="source-note">DKI Jakarta 16.165 jiwa/km² — lebih dari 100 kali lipat rata-rata nasional.
  Sumber: <strong>${esc(POPULATION.source)}</strong>.</p>
</section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-range]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      root.querySelector('#pop-trend').innerHTML = trendChart(btn.dataset.range);
    });
  });
  root.querySelectorAll('[data-island]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-island]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      root.querySelector('#pop-table').innerHTML = provinceTable(btn.dataset.island);
    });
  });
}
