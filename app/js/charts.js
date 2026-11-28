// NusaData — charts: grafik SVG murni, tanpa library. Setiap grafik mengembalikan
// string SVG yang bisa disisipkan ke halaman. Warna dipilih agar terbaca di tema
// terang maupun gelap; teks sumbu memakai currentColor.

import { esc } from './format.js';

const PALETTE = ['#2a9d8f', '#0e7a64', '#d9a441', '#d96c4f', '#5b8db2', '#7fb069'];

/** Langkah sumbu yang rapi: 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 atau 10 kali pangkat 10. */
function niceStep(raw) {
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  const step = n <= 1 ? 1 : n <= 1.5 ? 1.5 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 3 ? 3 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 6 ? 6 : n <= 8 ? 8 : 10;
  return step * pow;
}

/** Nilai terbesar yang rapi di atas nilai maksimum data. */
function niceMax(max) {
  return niceStep(max);
}

/** Rentang sumbu garis: melingkungi data dengan margin kecil, kelipatan langkah rapi. */
function lineRange(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  let step = niceStep((max - min) / 4 || 1);
  let lo = Math.floor(min / step) * step;
  let hi = Math.ceil(max / step) * step;
  if (lo === hi) { lo -= step; hi += step; }
  while ((hi - lo) / step > 6) {
    step *= 2;
    lo = Math.floor(min / step) * step;
    hi = Math.ceil(max / step) * step;
  }
  return { lo, hi, step };
}

function gridlines(lo, hi, height, top, bottom, width, left) {
  const ticks = 4;
  let out = '';
  for (let i = 0; i <= ticks; i++) {
    const v = lo + ((hi - lo) / ticks) * i;
    const y = top + height - ((v - lo) / (hi - lo)) * height;
    const isZero = Math.abs(v) < 1e-9 && lo < 0;
    const label = Number.isInteger(v) ? v.toLocaleString('id-ID') : v.toFixed(1).replace('.', ',');
    out += `<line x1="${left}" y1="${y}" x2="${width - 8}" y2="${y}" stroke="currentColor" stroke-opacity="${isZero ? 0.45 : 0.14}" />`;
    out += `<text x="${left - 8}" y="${y + 4}" text-anchor="end" font-size="11">${label}</text>`;
  }
  return out;
}

/**
 * Grafik garis: deret waktu. points: [{ x: '2015', y: 255.5 }].
 * formatY memformat angka sumbu dan label nilai.
 */
export function lineChart({ title, points, formatY, color = PALETTE[0], height = 300 }) {
  const width = 640;
  const left = 52, right = 16, top = 30, bottom = 36;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const { lo, hi } = lineRange(points.map((p) => p.y));
  const px = (i) => left + (i / (points.length - 1)) * plotW;
  const py = (v) => top + plotH - ((v - lo) / (hi - lo)) * plotH;
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)},${py(p.y).toFixed(1)}`).join(' ');
  const area = `${line} L${px(points.length - 1).toFixed(1)},${top + plotH} L${px(0).toFixed(1)},${top + plotH} Z`;
  const dots = points
    .map((p, i) => `<circle cx="${px(i).toFixed(1)}" cy="${py(p.y).toFixed(1)}" r="4" fill="${color}" stroke="var(--surface)" stroke-width="1.5"><title>${esc(p.x)}: ${esc(formatY(p.y))}</title></circle>`)
    .join('');
  const labels = points
    .filter((_, i) => i % 2 === 0 || i === points.length - 1)
    .map((p, i, arr) => {
      const idx = points.indexOf(p);
      return `<text x="${px(idx).toFixed(1)}" y="${top + plotH + 20}" text-anchor="middle" font-size="11">${esc(p.x)}</text>`;
    })
    .join('');
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
  <title>${esc(title)}</title>
  ${gridlines(lo, hi, plotH, top, bottom, width, left)}
  <path d="${area}" fill="${color}" fill-opacity="0.12" />
  <path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
  ${dots}${labels}
  <text x="${left}" y="${top - 10}" font-size="12" font-weight="700" fill="currentColor">${esc(title)}</text>
  <text x="${px(points.length - 1).toFixed(1)}" y="${(py(last.y) - 10).toFixed(1)}" text-anchor="end" font-size="13" font-weight="800" fill="${color}">${esc(formatY(last.y))}</text>
</svg>`;
}

/**
 * Grafik batang vertikal: deret waktu atau kategori berlabel pendek.
 * items: [{ label: '2024', value: 5.03 }].
 */
export function vbarChart({ title, items, formatValue, color = PALETTE[0], height = 300 }) {
  const width = 640;
  const left = 52, right = 16, top = 30, bottom = 36;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.08);
  const slot = plotW / items.length;
  const barW = Math.min(46, slot * 0.62);
  const bars = items
    .map((d, i) => {
      const h = (d.value / max) * plotH;
      const x = left + i * slot + (slot - barW) / 2;
      const y = top + plotH - h;
      const fill = i === items.length - 1 ? PALETTE[2] : color;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}"><title>${esc(d.label)}: ${esc(formatValue(d.value))}</title></rect>
  <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${esc(formatValue(d.value))}</text>
  <text x="${(x + barW / 2).toFixed(1)}" y="${top + plotH + 20}" text-anchor="middle" font-size="11">${esc(d.label)}</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
  <title>${esc(title)}</title>
  ${gridlines(0, max, plotH, top, bottom, width, left)}
  ${bars}
  <text x="${left}" y="${top - 10}" font-size="12" font-weight="700" fill="currentColor">${esc(title)}</text>
</svg>`;
}

/**
 * Grafik batang berkelompok: membandingkan dua seri per kategori
 * (mis. APK 2023 vs 2024 per jenjang). groups: label kategori;
 * series: [{ name, values }] dengan panjang yang sama dengan groups.
 */
export function groupedBarChart({ title, groups, series, formatValue, height = 300 }) {
  const width = 640;
  const left = 52, right = 16, top = 34, bottom = 36;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = niceMax(Math.max(...series.flatMap((s) => s.values)) * 1.1);
  const slot = plotW / groups.length;
  const barW = Math.min(52, (slot * 0.72) / series.length);
  const legend = series
    .map((s, i) => `<span><i style="background:${PALETTE[i === 0 ? 1 : 2]}"></i>${esc(s.name)}</span>`)
    .join('');
  let bars = '';
  groups.forEach((g, gi) => {
    const groupX = left + gi * slot;
    series.forEach((s, si) => {
      const v = s.values[gi];
      const h = (v / max) * plotH;
      const x = groupX + (slot - barW * series.length) / 2 + si * barW;
      const y = top + plotH - h;
      bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${PALETTE[si === 0 ? 1 : 2]}"><title>${esc(g)} ${esc(s.name)}: ${esc(formatValue(v))}</title></rect>
  <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${esc(formatValue(v))}</text>`;
    });
    bars += `<text x="${(groupX + slot / 2).toFixed(1)}" y="${top + plotH + 20}" text-anchor="middle" font-size="11">${esc(g)}</text>`;
  });
  return `<div class="chart-block">
  <p class="legend" aria-hidden="true">${legend}</p>
  <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
  <title>${esc(title)}</title>
  ${gridlines(0, max, plotH, top, bottom, width, left)}
  ${bars}
  <text x="${left}" y="${top - 12}" font-size="12" font-weight="700" fill="currentColor">${esc(title)}</text>
</svg></div>`;
}

/**
 * Grafik batang horizontal: peringkat dengan label panjang (provinsi).
 * items: [{ label: 'Jawa Barat', value: 50.35 }]. Terurut dari terbesar.
 */
export function hbarChart({ title, items, formatValue, color = PALETTE[1], height = 360 }) {
  const width = 640;
  const left = 132, right = 64, top = 30, bottom = 12;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.05);
  const slot = plotH / items.length;
  const barH = Math.min(22, slot * 0.6);
  const bars = items
    .map((d, i) => {
      const w = (d.value / max) * plotW;
      const y = top + i * slot + (slot - barH) / 2;
      const fill = i === 0 ? PALETTE[2] : color;
      return `<text x="${left - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12">${esc(d.label)}</text>
  <rect x="${left}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${fill}"><title>${esc(d.label)}: ${esc(formatValue(d.value))}</title></rect>
  <text x="${(left + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="currentColor">${esc(formatValue(d.value))}</text>`;
    })
    .join('\n  ');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart-svg" preserveAspectRatio="xMidYMid meet">
  <title>${esc(title)}</title>
  ${bars}
  <text x="${left}" y="${top - 10}" font-size="12" font-weight="700" fill="currentColor">${esc(title)}</text>
</svg>`;
}
