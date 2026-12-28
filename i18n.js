// Language switcher for HayoHealth (English is the default; French and Kinyarwanda in each page's T object)
window.HH = {
  lang: 'en',
  T: null,
  t(k) { const d = this.T[this.lang] || this.T.en; return d[k] ?? this.T.en[k] ?? k; },
  init(T) {
    this.T = T;
    const els = [...document.querySelectorAll('[data-i18n]')];
    const desc = document.querySelector('meta[name=description]');
    // English text comes from the page itself
    T.en = { _title: document.title, _desc: desc ? desc.content : '' };
    els.forEach(e => { T.en[e.dataset.i18n] = e.textContent; });

    const set = lang => {
      HH.lang = lang;
      const d = T[lang] || T.en;
      els.forEach(e => { const k = e.dataset.i18n; e.textContent = d[k] ?? T.en[k]; });
      document.title = d._title || T.en._title;
      if (desc) desc.content = d._desc || T.en._desc;
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
      // keep the language when moving between pages
      document.querySelectorAll('a[data-keep-lang]').forEach(a => {
        const u = new URL(a.getAttribute('href'), location.href);
        u.searchParams.set('lang', lang);
        a.href = u.pathname.split('/').pop() + u.search + u.hash;
      });
      try { localStorage.setItem('hh-lang', lang); } catch (e) {}
    };

    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));

    let start = 'en';
    try { start = new URLSearchParams(location.search).get('lang') || localStorage.getItem('hh-lang') || 'en'; } catch (e) {}
    if (!['en', 'fr', 'rw', 'sw'].includes(start)) start = 'en';
    set(start);
  }
};
