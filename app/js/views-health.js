// NusaData — halaman Kesehatan: umur harapan hidup, IPM, dan kesenjangan antarprovinsi.
// Tab Tertinggi/Terendah/Semua benar-benar memfilter tabel provinsi.

import { lineChart, hbarChart } from './charts.js';
import { fmt1, fmt2, esc } from './format.js';
import { HEALTH, HDI_SERIES, HDI_COMPONENTS_2024, HDI_TOP_PROVINCES, HDI_BOTTOM_PROVINCES } from '../data/health.js';

function provinceRows(which) {
  const rows = which === 'top'
    ? HDI_TOP_PROVINCES.map((p) => ({ ...p, tag: 'Tertinggi' }))
    : which === 'bottom'
      ? HDI_BOTTOM_PROVINCES.map((p) => ({ ...p, tag: 'Terendah' }))
      : [...HDI_TOP_PROVINCES.map((p) => ({ ...p, tag: 'Tertinggi' })), ...HDI_BOTTOM_PROVINCES.map((p) => ({ ...p, tag: 'Terendah' }))];
  return rows.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmt2(p.value)}</td><td>${esc(p.tag)}</td></tr>`).join('');
}

function provinceTable(which) {
  const caption = which === 'top' ? '5 provinsi IPM tertinggi, 2024' : which === 'bottom' ? '3 provinsi IPM terendah, 2024' : 'Provinsi IPM tertinggi dan terendah, 2024';
  return `<div class="table-scroll"><table class="data-table">
  <caption>${caption}</caption>
  <thead><tr><th scope="col">Provinsi</th><th scope="col" class="num">IPM</th><th scope="col">Kelompok</th></tr></thead>
  <tbody>${provinceRows(which)}</tbody>
</table></div>
<p class="source-note">IPM nasional 2024: 75,02 (kategori tinggi). Sumber: <strong>${esc(HEALTH.source)}</strong>.</p>`;
}

export function render() {
  const hdiChart = lineChart({
    title: 'Indeks Pembangunan Manusia Indonesia 2020–2024',
    points: HDI_SERIES.map((d) => ({ x: String(d.year), y: d.value })),
    formatY: (v) => fmt2(v),
  });
  const topChart = hbarChart({
    title: '5 provinsi dengan IPM tertinggi, 2024',
    items: HDI_TOP_PROVINCES.map((p) => ({ label: p.name, value: p.value })),
    formatValue: (v) => fmt2(v),
  });
  const componentRows = HDI_COMPONENTS_2024.map((c) => `<tr><td>${esc(c.name)}</td><td class="num">${esc(c.value)}</td></tr>`).join('');
  return `<p class="breadcrumb"><a href="#/">Beranda</a> / Kesehatan</p>
<section class="page-head"><h1>Kesehatan</h1>
<p class="lede">Bayi yang lahir di Indonesia pada 2024 diperkirakan hidup 74,15 tahun.
Indeks Pembangunan Manusia naik lima tahun berturut-turut — tetapi jarak antara
DKI Jakarta (84,15) dan Papua Barat Daya (54,43) masih hampir 30 poin.</p></section>

<section class="kpi-grid" aria-label="Angka utama kesehatan">
  <article class="kpi"><p class="kpi-label">Umur harapan hidup</p><p class="kpi-value">${fmt2(HEALTH.uhh2024)} <small>tahun</small></p><p class="kpi-sub">Saat lahir, 2024</p><p class="kpi-source">BPS, IPM 2024</p></article>
  <article class="kpi"><p class="kpi-label">IPM Indonesia</p><p class="kpi-value">${fmt2(HDI_SERIES[HDI_SERIES.length - 1].value)}</p><p class="kpi-sub">Naik 0,63 poin dari 2023</p><p class="kpi-source">BPS, IPM 2024</p></article>
  <article class="kpi"><p class="kpi-label">Pengeluaran per kapita</p><p class="kpi-value">Rp12,34 <small>juta/thn</small></p><p class="kpi-sub">Disesuaikan, 2024</p><p class="kpi-source">BPS, IPM 2024</p></article>
  <article class="kpi"><p class="kpi-label">IPM tertinggi</p><p class="kpi-value">${fmt2(HDI_TOP_PROVINCES[0].value)}</p><p class="kpi-sub">DKI Jakarta, 2024</p><p class="kpi-source">BPS, IPM 2024</p></article>
</section>

<section class="chart-card">
  <h3>Pembangunan manusia naik terus</h3>
  ${hdiChart}
  <p class="source-note">IPM menggabungkan tiga dimensi: umur panjang dan hidup sehat,
  pengetahuan, dan standar hidup layak. Sumber: <strong>${esc(HEALTH.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Yang paling tinggi — dan yang tertinggal</h3>
  ${topChart}
  <p class="source-note">Sumber: <strong>${esc(HEALTH.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Apa yang membentuk IPM 2024</h3>
  <div class="table-scroll"><table class="data-table">
  <caption>Komponen IPM Indonesia, 2024</caption>
  <thead><tr><th scope="col">Komponen</th><th scope="col" class="num">Nilai</th></tr></thead>
  <tbody>${componentRows}</tbody>
  </table></div>
  <p class="source-note">Sumber: <strong>${esc(HEALTH.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>IPM menurut provinsi</h3>
  <div class="filter-row" role="group" aria-label="Filter provinsi">
    <button class="filter-btn" type="button" data-hdi="all" aria-pressed="true">Semua</button>
    <button class="filter-btn" type="button" data-hdi="top" aria-pressed="false">Tertinggi</button>
    <button class="filter-btn" type="button" data-hdi="bottom" aria-pressed="false">Terendah</button>
  </div>
  <div id="hdi-table">${provinceTable('all')}</div>
</section>

<section class="callout">
  <p><strong>Membaca kesenjangan.</strong> IPM Papua Barat Daya (54,43) berada di kategori
  rendah, sementara 33 provinsi lain sudah kategori sedang ke atas. Kenaikan IPM nasional
  0,63 poin pada 2024 didorong perbaikan di ketiga dimensinya sekaligus.</p>
</section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-hdi]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-hdi]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      root.querySelector('#hdi-table').innerHTML = provinceTable(btn.dataset.hdi);
    });
  });
}
