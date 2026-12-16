(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LANGS = ['sr', 'en', 'ru'];
  let lang = 'en';
  const index = {}; // item key -> item, for the photo dialog

  function pickLang() {
    try {
      const s = localStorage.getItem('willow-lang');
      if (LANGS.includes(s)) return s;
    } catch (e) {}
    for (const l of (navigator.languages || [navigator.language || 'en'])) {
      const c = l.toLowerCase().slice(0, 2);
      if (c === 'ru' || c === 'uk' || c === 'be') return 'ru';
      if (['sr', 'hr', 'bs', 'sh', 'mk', 'sl'].includes(c)) return 'sr';
      if (c === 'en') return 'en';
    }
    return 'en';
  }

  function isDark() {
    const t = document.documentElement.dataset.theme;
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function syncThemeLabel() {
    const u = UI[lang];
    const btn = $('theme-toggle');
    if (btn) btn.setAttribute('aria-label', isDark() ? u.themeLight : u.themeDark);
  }

  function toggleTheme() {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('willow-theme', next); } catch (e) {}
    syncThemeLabel();
  }

  const title = (t) => Array.isArray(t) ? `${esc(t[0])} <em>${esc(t[1])}</em>` : esc(t);
  const plain = (t) => Array.isArray(t) ? t.join(' ') : t;

  function tags(it, u) {
    return (it.tags || []).map((t) => `<span class="tag ${t}">${esc(u[t])}</span>`).join('');
  }

  function price(it, u) {
    return `<span class="price">${esc(it.p)}<span class="vh"> ${esc(u.rsd)}</span></span>`;
  }

  function photoUrl(id) {
    return `img/${id}.webp`;
  }

  function img(id, alt) {
    return `<img src="${photoUrl(id)}" width="480" height="480" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  }

  function rowHTML(it, key, u) {
    const name = it.n[lang];
    const thumb = it.ph && it.ph.length
      ? `<button class="thumb" type="button" data-key="${key}" aria-label="${esc(u.photo)}: ${esc(name)}">${img(it.ph[0], '')}${it.ph.length > 1 ? `<span class="n" aria-hidden="true">${it.ph.length}</span>` : ''}</button>`
      : '';
    return `<li class="row"><div><div class="name">${esc(name)}${it.v ? ` <span class="vol">${esc(it.v)}</span>` : ''}${tags(it, u)}</div>${it.d ? `<p class="desc">${esc(it.d[lang])}</p>` : ''}</div>${price(it, u)}${thumb}</li>`;
  }

  function cardHTML(it, key, u) {
    const name = it.n[lang];
    return `<li class="card"><button class="ph" type="button" data-key="${key}" aria-label="${esc(u.photo)}: ${esc(name)}">${img(it.ph[0], '')}</button><div class="head"><div class="name">${esc(name)}${tags(it, u)}</div>${price(it, u)}</div>${it.d ? `<p class="desc">${esc(it.d[lang])}</p>` : ''}</li>`;
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem('willow-lang', lang); } catch (err) {}
    render();
  }

  function render() {
    const u = UI[lang];
    document.documentElement.lang = u.htmlLang;
    $('skip').textContent = u.skip;
    $('lang').setAttribute('aria-label', u.language);
    document.querySelectorAll('#lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('nav-lang').textContent = lang.toUpperCase();
    $('nav-lang').setAttribute('aria-label', u.switchLang);
    $('to-top').setAttribute('aria-label', u.toTop);
    syncThemeLabel();

    $('hero-title').innerHTML = `Willow <em>${esc(u.hero[0])}</em>`;
    $('hero-note').textContent = u.note;
    $('hero-img').alt = u.heroAlt;
    $('nav').setAttribute('aria-label', u.sections);
    $('dlg-close').setAttribute('aria-label', u.close);
    $('dlg-prev').setAttribute('aria-label', u.prev);
    $('dlg-next').setAttribute('aria-label', u.next);

    let nav = '';
    let html = '';
    for (const g of MENU) {
      html += `<section class="group" aria-labelledby="g-${g.id}"><h2 id="g-${g.id}">${esc(g.t[lang])}</h2>`;
      for (const s of g.sections) {
        nav += `<li><a href="#${s.id}" data-sec="${s.id}">${esc(plain(s.t[lang]))}</a></li>`;
        const note = s.note && s.note[lang] ? `<p class="sec-note">${esc(s.note[lang])}</p>` : '';
        const items = s.items.map((it, i) => {
          const key = `${s.id}-${i}`;
          index[key] = it;
          return s.panel ? cardHTML(it, key, u) : rowHTML(it, key, u);
        }).join('');
        if (s.panel) {
          html += `<section class="sec panel" id="${s.id}" aria-labelledby="h-${s.id}"><h3 id="h-${s.id}">${title(s.t[lang])}</h3>${note}<ul class="cards ${s.panel}">${items}</ul></section>`;
        } else {
          const hasPh = s.items.some((it) => it.ph && it.ph.length);
          html += `<section class="sec${hasPh ? ' has-photos' : ''}" id="${s.id}" aria-labelledby="h-${s.id}"><h3 id="h-${s.id}">${title(s.t[lang])}</h3>${note}<ul class="list${s.one ? ' one' : ''}">${items}</ul></section>`;
        }
      }
      html += '</section>';
    }
    $('nav-list').innerHTML = nav;
    $('menu').innerHTML = html;

    const visitRows = [];
    if (INFO.address && INFO.address[lang]) visitRows.push(`<dt>${esc(u.address)}</dt><dd>${esc(INFO.address[lang])}</dd>`);
    if (INFO.hours && INFO.hours[lang]) visitRows.push(`<dt>${esc(u.hours)}</dt><dd>${esc(INFO.hours[lang])}</dd>`);
    const visitHTML = visitRows.length ? `<dl class="wifi visit">${visitRows.join('')}</dl>` : '';
    const mapBtn = INFO.map ? `<a class="btn" href="${INFO.map}" target="_blank" rel="noopener">${esc(u.map)}</a>` : '';

    $('foot').innerHTML = `
      <div><h2>${esc(u.wifi)}</h2>
        <div class="wifi-row">
          <button class="wifi-qr" type="button" id="open-wifi-qr" aria-label="${esc(u.wifiQrOpen)}">
            <img src="img/wifi-qr.svg" width="84" height="84" alt="">
          </button>
          <dl class="wifi">
            <dt>${esc(u.network)}</dt><dd>${esc(INFO.wifi.network)}</dd>
            <dt>${esc(u.password)}</dt><dd><span id="wifi-pass">${esc(INFO.wifi.password)}</span> <button class="btn small" type="button" id="copy-pass">${esc(u.copy)}</button><span class="vh" role="status" id="copy-status"></span></dd>
          </dl>
        </div>${visitHTML}</div>
      <div><h2>${esc(u.find)}</h2>
        <div class="links"><a class="btn fill" href="${INFO.instagram}" target="_blank" rel="noopener">${esc(u.instagram)}</a><a class="btn" href="${INFO.review}" target="_blank" rel="noopener">${esc(u.review)}</a>${mapBtn}</div>
        <p class="fine">Willow coffee shop · ${esc(u.note.split('. ').slice(1).join('. '))}</p></div>`;
    $('qr-title').textContent = u.wifi;
    $('qr-close').setAttribute('aria-label', u.close);
    $('qr-net').textContent = `${INFO.wifi.network} · ${INFO.wifi.password}`;
    $('qr-hint').textContent = u.wifiQrHint;
    $('qr-copy').textContent = u.copyPass;
    spy();
  }

  /* Highlight the section in view */
  let io;
  function spy() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) return;
    const list = $('nav-list');
    io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        list.querySelectorAll('a').forEach((a) => {
          const on = a.dataset.sec === e.target.id;
          if (on) {
            a.setAttribute('aria-current', 'true');
            list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
          } else {
            a.removeAttribute('aria-current');
          }
        });
      }
    }, { rootMargin: '-18% 0px -72% 0px' });
    document.querySelectorAll('.sec').forEach((s) => io.observe(s));
  }

  /* Show floating back-to-top and sticky quick-language button when scrolled */
  const toTopBtn = $('to-top');
  const navLangBtn = $('nav-lang');
  function onScroll() {
    const y = window.scrollY;
    toTopBtn.hidden = y < 420;
    navLangBtn.hidden = y < 140;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  navLangBtn.addEventListener('click', () => setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]));
  $('theme-toggle').addEventListener('click', toggleTheme);

  /* Photo dialog */
  const dlg = $('dlg');
  const strip = $('dlg-strip');
  let count = 1;
  function page() { return Math.round(strip.scrollLeft / Math.max(1, strip.clientWidth)); }
  function showCount() { $('dlg-count').textContent = `${page() + 1} / ${count}`; }
  function openPhoto(key) {
    const it = index[key];
    if (!it || !it.ph || !it.ph.length) return;
    count = it.ph.length;
    strip.innerHTML = it.ph.map((id, i) => `<img src="${photoUrl(id)}" width="960" height="960" alt="${esc(it.n[lang])}${count > 1 ? ` (${i + 1}/${count})` : ''}">`).join('');
    $('dlg-name').textContent = it.n[lang];
    $('dlg-price').textContent = it.p;
    $('dlg-desc').textContent = it.d ? it.d[lang] : '';
    $('dlg-desc').hidden = !it.d;
    $('dlg-pager').hidden = count < 2;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    strip.scrollLeft = 0;
    showCount();
  }

  strip.addEventListener('scroll', showCount, { passive: true });
  const step = (d) => strip.scrollTo({ left: (page() + d) * strip.clientWidth, behavior: 'smooth' });
  $('dlg-prev').addEventListener('click', () => step(-1));
  $('dlg-next').addEventListener('click', () => step(1));
  $('dlg-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }
  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      if (document.execCommand('copy')) done();
      document.body.removeChild(ta);
    } catch (err) {}
  }

  /* Wi-Fi QR dialog */
  const qrDlg = $('qr-dlg');
  $('qr-close').addEventListener('click', () => qrDlg.close());
  qrDlg.addEventListener('click', (e) => { if (e.target === qrDlg) qrDlg.close(); });
  $('qr-copy').addEventListener('click', () => {
    const u = UI[lang];
    const btn = $('qr-copy');
    copyText(INFO.wifi.password, () => {
      btn.textContent = u.copied;
      setTimeout(() => { btn.textContent = u.copyPass; }, 1800);
    });
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('#open-wifi-qr')) {
      if (qrDlg.showModal) qrDlg.showModal(); else qrDlg.setAttribute('open', '');
      return;
    }
    const ph = e.target.closest('[data-key]');
    if (ph) { openPhoto(ph.dataset.key); return; }
    const a = e.target.closest('a[data-sec]');
    if (a) {
      e.preventDefault();
      const t = $(a.dataset.sec);
      if (t) t.scrollIntoView({ block: 'start' });
      return;
    }
    const lb = e.target.closest('#lang button');
    if (lb) { setLang(lb.dataset.lang); return; }
    if (e.target.id === 'copy-pass') {
      const u = UI[lang];
      const btn = e.target;
      const done = () => {
        btn.textContent = u.copied;
        $('copy-status').textContent = u.copied;
        setTimeout(() => { btn.textContent = u.copy; }, 1800);
      };
      copyText(INFO.wifi.password, done);
    }
  });

  lang = pickLang();
  render();
  onScroll();
})();
