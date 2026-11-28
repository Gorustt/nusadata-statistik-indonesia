// NusaData — router: rute hash ke halaman. Halaman topik dimuat belakangan
// (dynamic import) supaya muatan pertama tetap kecil; beranda dimuat langsung.
//
//   #/              beranda
//   #/populasi      penduduk
//   #/ekonomi       ekonomi
//   #/pendidikan    pendidikan
//   #/kesehatan     kesehatan
//
// window.__shotReady bernilai false selama halaman dirender dan true setelah
// halaman tampil, supaya skrip screenshot tahu kapan memotret.

import { homeView } from './views-home.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const ROUTES = {
  '': { title: 'NusaData — Statistik Indonesia', nav: 'home', load: () => Promise.resolve({ render: homeView }) },
  populasi: { title: 'Populasi — NusaData', nav: 'populasi', load: () => import('./views-population.js') },
  ekonomi: { title: 'Ekonomi — NusaData', nav: 'ekonomi', load: () => import('./views-economy.js') },
  pendidikan: { title: 'Pendidikan — NusaData', nav: 'pendidikan', load: () => import('./views-education.js') },
  kesehatan: { title: 'Kesehatan — NusaData', nav: 'kesehatan', load: () => import('./views-health.js') },
};

function notFoundView(route) {
  return `<p class="breadcrumb"><a href="#/">Beranda</a> / Tidak ditemukan</p>
<h1>Halaman tidak ditemukan</h1>
<p class="lede">Tidak ada halaman statistik di alamat “${route}”. Pilih salah satu topik di bawah ini.</p>
<p><a href="#/populasi">Populasi</a> · <a href="#/ekonomi">Ekonomi</a> · <a href="#/pendidikan">Pendidikan</a> · <a href="#/kesehatan">Kesehatan</a></p>`;
}

export async function render() {
  window.__shotReady = false;
  const key = location.hash.replace(/^#\/?/, '').split('/')[0].split('?')[0];
  const route = ROUTES[key];
  let html;
  let nav = key;
  if (!route) {
    html = notFoundView(key || '/');
    document.title = 'Tidak ditemukan — NusaData';
    nav = '';
  } else {
    try {
      const mod = await route.load();
      html = mod.render();
      document.title = route.title;
      if (typeof mod.mount === 'function') {
        app.innerHTML = html;
        mod.mount(app);
        window.scrollTo(0, 0);
        window.__shotReady = true;
        setNav(nav);
        return;
      }
    } catch {
      html = notFoundView(key);
      document.title = 'Tidak ditemukan — NusaData';
      nav = '';
    }
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);
  window.__shotReady = true;
  setNav(nav);
}

function setNav(current) {
  for (const link of navLinks) {
    if (link.dataset.nav === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', render);
