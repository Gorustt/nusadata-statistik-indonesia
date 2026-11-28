// NusaData — halaman Ekonomi: PDB dan pertumbuhan, kemiskinan, lapangan kerja.
// Tombol Nominal/Pertumbuhan benar-benar mengganti grafik PDB.

import { vbarChart, lineChart } from './charts.js';
import { fmt1, fmt2, fmtPct, fmtRpTriliun, fmtInt, esc } from './format.js';
import { GDP, GDP_SERIES, POVERTY, POVERTY_SERIES, LABOUR, TPT_SERIES, PRICES } from '../data/economy.js';

function gdpChart(mode) {
  if (mode === 'growth') {
    return lineChart({
      title: 'Pertumbuhan ekonomi Indonesia 2015–2024 (%)',
      points: GDP_SERIES.map((d) => ({ x: String(d.year), y: d.growth })),
      formatY: (v) => `${fmt2(v)}%`,
    });
  }
  return vbarChart({
    title: 'PDB harga berlaku 2015–2024 (Rp triliun)',
    items: GDP_SERIES.map((d) => ({ label: String(d.year), value: d.nominal })),
    formatValue: (v) => fmtInt(v),
  });
}

function economyTable() {
  const rows = GDP_SERIES.map((d) => {
    const pov = POVERTY_SERIES.find((p) => p.year === d.year);
    const tpt = TPT_SERIES.find((t) => t.year === d.year);
    return `<tr><td>${d.year}</td><td class="num">${fmtInt(d.nominal)}</td><td class="num">${fmt2(d.growth)}%</td><td class="num">${fmt2(pov.value)}%</td><td class="num">${fmt2(tpt.value)}%</td></tr>`;
  }).join('');
  return `<div class="table-scroll"><table class="data-table">
  <caption>Indikator ekonomi tahunan, 2015–2024</caption>
  <thead><tr><th scope="col">Tahun</th><th scope="col" class="num">PDB (Rp triliun)</th><th scope="col" class="num">Pertumbuhan</th><th scope="col" class="num">Kemiskinan (Mar)</th><th scope="col" class="num">Pengangguran (Agu)</th></tr></thead>
  <tbody>${rows}</tbody>
</table></div>
<p class="source-note">PDB &amp; pertumbuhan: <strong>${esc(GDP.source)}</strong>. Kemiskinan:
<strong>${esc(POVERTY.source)}</strong>. Pengangguran: <strong>${esc(LABOUR.source)}</strong>.</p>`;
}

export function render() {
  const povertyChart = lineChart({
    title: 'Tingkat kemiskinan Maret 2015–2024 (%)',
    points: POVERTY_SERIES.map((d) => ({ x: String(d.year), y: d.value })),
    formatY: (v) => `${fmt2(v)}%`,
  });
  return `<p class="breadcrumb"><a href="#/">Beranda</a> / Ekonomi</p>
<section class="page-head"><h1>Ekonomi</h1>
<p class="lede">PDB Indonesia mencapai Rp22.139 triliun pada 2024 dan tumbuh 5,03%.
Kemiskinan turun ke titik terendah dalam satu dekade: 8,57% pada September 2024.</p></section>

<section class="kpi-grid" aria-label="Angka utama ekonomi">
  <article class="kpi"><p class="kpi-label">PDB 2024</p><p class="kpi-value">${fmtRpTriliun(GDP.nominal2024)}</p><p class="kpi-sub">Harga berlaku</p><p class="kpi-source">BPS, Pertumbuhan Ekonomi 2024</p></article>
  <article class="kpi"><p class="kpi-label">Pertumbuhan</p><p class="kpi-value">${fmtPct(GDP.growth2024)}</p><p class="kpi-sub">2024, dari 5,05% pada 2023</p><p class="kpi-source">BPS, Pertumbuhan Ekonomi 2024</p></article>
  <article class="kpi"><p class="kpi-label">Kemiskinan</p><p class="kpi-value">${fmtPct(POVERTY.rateSep2024)}</p><p class="kpi-sub">${fmt1(POVERTY.peopleSep2024)} juta jiwa, Sep 2024</p><p class="kpi-source">BPS, Profil Kemiskinan 2024</p></article>
  <article class="kpi"><p class="kpi-label">Pengangguran</p><p class="kpi-value">${fmtPct(LABOUR.tptAug2024)}</p><p class="kpi-sub">${fmt1(LABOUR.workingAug2024)} juta orang bekerja</p><p class="kpi-source">BPS, Ketenagakerjaan Agu 2024</p></article>
</section>

<section class="chart-card">
  <h3>Seberapa besar ekonomi Indonesia</h3>
  <div class="filter-row" role="group" aria-label="Tampilan PDB">
    <button class="filter-btn" type="button" data-gdp="nominal" aria-pressed="true">PDB nominal (Rp triliun)</button>
    <button class="filter-btn" type="button" data-gdp="growth" aria-pressed="false">Pertumbuhan (%)</button>
  </div>
  <div id="gdp-chart">${gdpChart('nominal')}</div>
  <p class="source-note">Tahun 2020 turun −2,07% karena pandemi COVID-19, lalu pulih 3,70% (2021)
  dan 5,31% (2022). Sumber: <strong>${esc(GDP.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Kemiskinan terus menurun</h3>
  <p>Dari 11,22% pada Maret 2015 menjadi 9,03% pada Maret 2024 — dan 8,57% pada
  September 2024, terendah sejak krisis 1998. Jumlah penduduk miskin: 24,06 juta jiwa.</p>
  ${povertyChart}
  <p class="source-note">Sumber: <strong>${esc(POVERTY.source)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Sepuluh tahun dalam satu tabel</h3>
  ${economyTable()}
</section>

<section class="callout">
  <p><strong>Harga-harga 2024.</strong> Inflasi tahunan 2024 tercatat ${fmt2(PRICES.inflation2024)}%
  (BPS, 2 Jan 2025) dan rasio gini September 2024 sebesar ${fmt2(PRICES.giniSep2024)} —
  ketimpangan relatif stabil di kisaran 0,38–0,40 selama satu dekade terakhir.</p>
</section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-gdp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-gdp]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      root.querySelector('#gdp-chart').innerHTML = gdpChart(btn.dataset.gdp);
    });
  });
}
