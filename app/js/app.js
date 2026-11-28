// NusaData — entry: tema gelap/terang, lalu router.
//
// Tema disimpan di localStorage; tanpa simpanan, ikuti preferensi sistem.

import { render } from './router.js';

const toggle = document.getElementById('theme-toggle');
const stored = localStorage.getItem('nusadata-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let theme = stored === 'dark' || stored === 'light' ? stored : prefersDark ? 'dark' : 'light';

function applyTheme(next) {
  theme = next;
  document.documentElement.dataset.theme = theme;
  toggle.textContent = theme === 'dark' ? 'Terang' : 'Gelap';
  toggle.setAttribute('aria-label', theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  localStorage.setItem('nusadata-theme', theme);
}

toggle.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
applyTheme(theme);
render();
