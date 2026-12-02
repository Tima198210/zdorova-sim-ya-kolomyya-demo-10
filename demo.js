'use strict';

const menu = document.querySelector('#mobile-menu');
const toggle = document.querySelector('.menu-button');
if (typeof menu.showModal === 'function') {
  document.documentElement.classList.add('enhanced');
  toggle.hidden = false;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => toggle.setAttribute('aria-expanded', 'false'));
  menu.querySelector('nav').addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.close();
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
    if (event.matches && menu.open) menu.close();
  });
}

const search = document.querySelector('[data-price-query]');
if (search) {
  const rows = [...document.querySelectorAll('.price-table tbody tr')];
  const empty = document.querySelector('.price-panel .empty');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase('uk');
    for (const row of rows) row.hidden = !row.textContent.toLocaleLowerCase('uk').includes(query);
    empty.hidden = rows.some((row) => !row.hidden);
  });
}

for (const photo of document.querySelectorAll('[data-photo]')) {
  const image = photo.querySelector('img');
  const hidePhoto = () => {
    photo.hidden = true;
    photo.closest('.hero')?.classList.add('hero-text-only');
    const gallery = photo.closest('.gallery');
    if (gallery && [...gallery.querySelectorAll('[data-photo]')].every((item) => item.hidden)) {
      gallery.hidden = true;
      for (const link of document.querySelectorAll('a[href="#gallery"]')) link.hidden = true;
    }
  };
  image.addEventListener('error', hidePhoto);
  if (image.complete && image.naturalWidth === 0) hidePhoto();
}
