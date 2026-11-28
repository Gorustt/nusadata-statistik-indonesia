// NusaData — format: angka Indonesia (id-ID) dan escape HTML.

const nfInt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** 281603800 -> "281.603.800" */
export function fmtInt(value) {
  return nfInt.format(value);
}

/** 281.6 -> "281,6" */
export function fmt1(value) {
  return nf1.format(value);
}

/** 5.03 -> "5,03" */
export function fmt2(value) {
  return nf2.format(value);
}

/** 5.03 -> "5,03%" */
export function fmtPct(value) {
  return `${fmt2(value)}%`;
}

/** 22139 (Rp triliun) -> "Rp22.139 triliun" */
export function fmtRpTriliun(value) {
  return `Rp${nfInt.format(value)} triliun`;
}

/** Escape text before it is interpolated into HTML. */
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
