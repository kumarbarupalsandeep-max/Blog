(() => {
  const paths = {
    sprout: '<path d="M12 21v-9"/><path d="M12 12C7 12 4 9 4 4c5 0 8 3 8 8Z"/><path d="M12 15c0-4 3-7 8-7 0 5-3 8-8 8"/>',
    wheat: '<path d="M12 22V3"/><path d="M12 7c-3 0-5-2-5-5 3 0 5 2 5 5Z"/><path d="M12 12c-3 0-5-2-5-5 3 0 5 2 5 5Z"/><path d="M12 17c-3 0-5-2-5-5 3 0 5 2 5 5Z"/><path d="M12 9c3 0 5-2 5-5-3 0-5 2-5 5Z"/><path d="M12 14c3 0 5-2 5-5-3 0-5 2-5 5Z"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/>',
    bee: '<path d="M12 8c-3-3-7-1-7 2s3 4 7 2"/><path d="M12 8c3-3 7-1 7 2s-3 4-7 2"/><ellipse cx="12" cy="14" rx="4" ry="6"/><path d="M9 12h6M9 15h6M12 8V6"/>',
    mushroom: '<path d="M4 11a8 8 0 0 1 16 0Z"/><path d="M10 11v7a2 2 0 0 0 4 0v-7"/><path d="M8 21h8"/>',
    goat: '<path d="M5 9 3 5l5 2M19 9l2-4-5 2"/><path d="M6 9a6 6 0 0 1 12 0v5a6 6 0 0 1-12 0Z"/><path d="M9 12h.01M15 12h.01M10 17h4"/>',
    milk: '<path d="M8 3h8l1 4-1 2v12H8V9L7 7Z"/><path d="M7 7h10M8 12h8"/>',
    can: '<path d="M5 7h14v14H5z"/><path d="M8 7V4h8v3M8 11h8M9 15h6"/>',
    recycle: '<path d="m7 7 3-4 3 4M10 3v5"/><path d="m17 9 4 2-2 5M21 11l-5 2"/><path d="m8 17-1 4-5-1M7 21l3-4"/><path d="M7 8a7 7 0 0 0-2 8M17 8a7 7 0 0 1 2 8M9 20a7 7 0 0 0 7 0"/>',
    seedling: '<path d="M12 21v-9"/><path d="M12 12c0-5 3-8 8-8 0 5-3 8-8 8Z"/><path d="M12 16c0-4-3-7-8-7 0 5 3 7 8 7Z"/>',
    chicken: '<path d="M7 14a5 5 0 0 1 10 0v4H7z"/><path d="m17 10 3-2-1 4M8 9 6 6l4 1"/><path d="M10 18v3M15 18v3M17 13h.01"/>',
    tractor: '<path d="M3 16h13l2 3H5z"/><circle cx="7" cy="19" r="2.5"/><circle cx="17" cy="19" r="2"/><path d="M8 16V8h6l2 8M11 8V5h4l2 3M4 12h4"/>',
    leaf: '<path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z"/><path d="M4 20c3-5 7-8 12-11"/>'
  };
  const symbols = {'🌾':'wheat','🌱':'sprout','💧':'droplet','📋':'clipboard','🐝':'bee','🍄':'mushroom','🐐':'goat','🥛':'milk','🥫':'can','♻':'recycle','🌼':'seedling','🐓':'chicken','🪴':'seedling','🚜':'tractor'};
  const draw = key => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[key]||paths.leaf)+'</svg>';
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML=draw(el.dataset.icon); el.classList.add('icon-svg'); });
  document.querySelectorAll('.symbol').forEach(el => { const key=symbols[el.textContent.trim()]||'sprout'; el.innerHTML=draw(key); el.classList.add('icon-svg'); });
})();