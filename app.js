(() => {
  for (const root of document.querySelectorAll('.bf')) {
    if (root.hasAttribute('data-ready')) continue;
    const menu = root.querySelector('button.bf-menu'), nav = root.querySelector('#bf-nav');
    const setOpen = (open) => {
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('bf-open', open);
      menu.querySelector('span').textContent = open ? '−' : '+';
    };
    menu.hidden = false;
    root.setAttribute('data-ready','');
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setOpen(false); menu.focus();
      }
    });
    const admin = document.querySelector('#wpadminbar');
    if (admin) {
      const offset = () => root.style.setProperty('--navtop', Math.max(0, admin.getBoundingClientRect().bottom) + 'px');
      offset();
      addEventListener('resize', offset, {passive:true});
      addEventListener('scroll', offset, {passive:true});
    }
    for (const gallery of root.querySelectorAll('[data-gallery]')) {
      const filters = gallery.querySelector('.bf-filters');
      const status = gallery.querySelector('.bf-filterstatus');
      const buttons = [...filters.querySelectorAll('button')];
      const cards = [...gallery.querySelectorAll('[data-detail]')];
      filters.hidden = false;
      for (const button of buttons) button.addEventListener('click', () => {
        const type = button.dataset.filter;
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        for (const card of cards) card.hidden = type !== 'all' && type !== card.dataset.detail;
        const n = cards.filter(card => !card.hidden).length;
        status.textContent = n + (n === 1 ? ' illustration shown.' : ' illustrations shown.');
      });
    }
  }
})();
