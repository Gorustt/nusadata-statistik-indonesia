// NusaData — halaman Pendidikan: partisipasi sekolah dan lama sekolah.
// Tab APK/APM benar-benar mengganti grafik perbandingan 2023 vs 2024.

import { groupedBarChart, hbarChart } from './charts.js';
import { fmt1, fmt2, fmtPct, esc } from './format.js';
import { SCHOOLING, APS_2024, APK, APM, PARTICIPATION_SOURCE } from '../data/education.js';

function participationChart(kind) {
  const rows = kind === 'apk' ? APK : APM;
  return groupedBarChart({
    title: `${kind === 'apk' ? 'Angka Partisipasi Kasar' : 'Angka Partisipasi Murni'} menurut jenjang, 2023 vs 2024 (%)`,
    groups: rows.map((r) => r.level.replace('/sederajat', '')),
    series: [
      { name: '2023', values: rows.map((r) => r.y2023) },
      { name: '2024', values: rows.map((r) => r.y2024) },
    ],
    formatValue: (v) => fmt2(v),
  });
}

function participationTable() {
  const rows = APK.map((a, i) => {
    const m = APM[i];
    return `<tr><td>${esc(a.level)}</td><td class="num">${fmt2(a.y2023)}%</td><td class="num">${fmt2(a.y2024)}%</td><td class="num">${fmt2(m.y2023)}%</td><td class="num">${fmt2(m.y2024)}%</td></tr>`;
  }).join('');
  return `<div class="table-scroll"><table class="data-table">
  <caption>APK dan APM menurut jenjang, 2023–2024 (%)</caption>
  <thead><tr><th scope="col">Jenjang</th><th scope="col" class="num">APK 2023</th><th scope="col" class="num">APK 2024</th><th scope="col" class="num">APM 2023</th><th scope="col" class="num">APM 2024</th></tr></thead>
  <tbody>${rows}</tbody>
</table></div>
<p class="source-note">Sumber: <strong>${esc(PARTICIPATION_SOURCE)}</strong>.</p>`;
}

export function render() {
  const apsChart = hbarChart({
    title: 'Angka Partisipasi Sekolah 2024 menurut usia (%)',
    items: APS_2024.map((d) => ({ label: `${d.age} (${d.level})`, value: d.value })),
    formatValue: (v) => fmt2(v),
  });
  return `<p class="breadcrumb"><a href="#/">Beranda</a> / Pendidikan</p>
<section class="page-head"><h1>Pendidikan</h1>
<p class="lede">Hampir semua anak usia sekolah dasar bersekolah (99,56%), tetapi partisipasi
turun tajam di usia SMA: 86,04% pada 2024. Anak Indonesia rata-rata berpeluang
bersekolah 13,21 tahun.</p></section>

<section class="kpi-grid" aria-label="Angka utama pendidikan">
  <article class="kpi"><p class="kpi-label">Harapan lama sekolah</p><p class="kpi-value">${fmt2(SCHOOLING.hls2024)} <small>tahun</small></p><p class="kpi-sub">Anak usia 7+ pada 2024</p><p class="kpi-source">BPS, IPM 2024</p></article>
  <article class="kpi"><p class="kpi-label">Rata-rata lama sekolah</p><p class="kpi-value">${fmt2(SCHOOLING.rls2024)} <small>tahun</small></p><p class="kpi-sub">Penduduk 25 tahun ke atas</p><p class="kpi-source">BPS, IPM 2024</p></article>
  <article class="kpi"><p class="kpi-label">APS usia 7–12 th</p><p class="kpi-value">${fmtPct(APS_2024[0].value)}</p><p class="kpi-sub">Hampir universal di SD</p><p class="kpi-source">BPS, Susenas Mar 2024</p></article>
  <article class="kpi"><p class="kpi-label">APS usia 16–18 th</p><p class="kpi-value">${fmtPct(APS_2024[2].value)}</p><p class="kpi-sub">Sekitar 1 dari 7 tidak sekolah</p><p class="kpi-source">BPS, Susenas Mar 2024</p></article>
</section>

<section class="chart-card">
  <h3>Partisipasi menurut jenjang</h3>
  <div class="filter-row" role="group" aria-label="Jenis angka partisipasi">
    <button class="filter-btn" type="button" data-part="apk" aria-pressed="true">APK (kasar)</button>
    <button class="filter-btn" type="button" data-part="apm" aria-pressed="false">APM (murni)</button>
  </div>
  <div id="part-chart">${participationChart('apk')}</div>
  <p class="source-note">APK membandingkan semua murid di satu jenjang — tanpa memandang usia —
  dengan penduduk usia resmi jenjang itu, sehingga bisa melebihi 100%. APM hanya menghitung
  murid yang usianya sesuai jenjang. Sumber: <strong>${esc(PARTICIPATION_SOURCE)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>Di mana anak berhenti sekolah</h3>
  <p>Partisipasi hampir penuh sampai SMP, lalu turun 13 poin di usia SMA. Inilah
  “kebocoran” terbesar dalam pendidikan Indonesia.</p>
  ${apsChart}
  <p class="source-note">Sumber: <strong>${esc(PARTICIPATION_SOURCE)}</strong>.</p>
</section>

<section class="chart-card">
  <h3>APK dan APM berdampingan</h3>
  ${participationTable()}
</section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-part]').forEach((btn) => {
    btn.addEventListener('click', () => {
      root.querySelectorAll('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      root.querySelector('#part-chart').innerHTML = participationChart(btn.dataset.part);
    });
  });
}
