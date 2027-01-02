// Shared site navigation at every screen size; original page header is the no-script fallback.
(() => {
  const original = document.querySelector('header');
  if (!original) return;
  // Expose the same shopping doorway in existing desktop and mobile navigation.
  const desktopMenu = original.querySelector('nav');
  if (desktopMenu && !desktopMenu.querySelector('a[href="/training-digital-resources"]')) {
    const shop = document.createElement('a');
    shop.href = '/training-digital-resources';
    shop.textContent = 'Shop';
    if (location.pathname.replace(/\.html$/, '') === shop.pathname) shop.setAttribute('aria-current', 'page');
    const last = [...desktopMenu.querySelectorAll('a')].find(a => /^(Contact(?: Elle)?|Work With Elle)$/i.test(a.textContent.trim()));
    if (last) last.before(shop); else desktopMenu.append(shop);
  }
  // Events is a permanent doorway for both business and Starting Point workshops.
  if (desktopMenu && !desktopMenu.querySelector('a[href="/events"]')) {
    const events = document.createElement('a');
    events.href = '/events';
    events.textContent = 'Events';
    if (location.pathname.replace(/\.html$/, '') === events.pathname) events.setAttribute('aria-current','page');
    const contact = [...desktopMenu.querySelectorAll('a')].find(a => /^(Contact(?: Elle)?|Work With Elle)$/i.test(a.textContent.trim()));
    if (contact) contact.before(events); else desktopMenu.append(events);
  }
  const screen = matchMedia('(max-width: 760px)');
  const bar = document.createElement('div');
  const root = bar.attachShadow({mode:'open'});
  root.innerHTML = `
    <style>
      * { box-sizing:border-box }
      a,button { color:#10382c; text-decoration:none }
      :host { font-family:Arial,Helvetica,sans-serif }
      .row { display:flex; align-items:center; justify-content:space-between;
        padding:10px 4%; background:#fffbf2; border-bottom:1px solid #decfaa }
      .name { font:700 clamp(13px,4vw,18px)/1.3 Georgia,serif; letter-spacing:.025em; padding:4px 0 }
      small { display:block; font:700 10px/1.5 Arial,sans-serif; letter-spacing:.19em; color:#806122; margin-top:3px }
      button { display:grid; place-items:center; width:46px; height:46px; border:0;
        background:none; cursor:pointer; border-radius:50%; flex:none }
      a:focus-visible,button:focus-visible { outline:2px solid #926e2d; outline-offset:2px }
      button:hover,button[aria-expanded=true] { background:#f2ebd9 }
      [aria-expanded=true] .open,[aria-expanded=false] .close { display:none }
      nav { position:absolute; top:100%; left:0; right:0; padding:6px 5% 16px;
        background:#fffbf2; box-shadow:0 14px 24px #0c271c26;
        max-height:calc(100vh - 75px); max-height:calc(100dvh - 75px); overflow:auto; overscroll-behavior:contain }
      nav[hidden] { display:none!important }
      .desktop-label { display:none }
      nav a { display:block; padding:14px 0; font:normal 19px/1.3 Georgia,serif; border-bottom:1px solid #e5d9bb }
      nav a:hover, nav a[aria-current] { text-decoration:underline; text-decoration-color:#aa833b; text-underline-offset:5px }
      nav .extra { font:600 15px/1.4 Arial,sans-serif }
      nav .contact { background:#123e31; color:white; border-radius:10px; text-align:center; margin-top:14px; border:0 }
      @media (min-width:761px) {
        :host { display:flex; align-items:center; justify-content:space-between; gap:24px;
          min-height:83px; padding:12px max(24px,calc((100% - 1120px)/2));
          background:#fffdf8; border-bottom:1px solid #dfd3bb; }
        .row { flex:none; padding:0; border:0; background:transparent }
        .name { font:700 18px/1.22 Georgia,"Times New Roman",serif; white-space:nowrap }
        small { color:#917040; margin-top:3px }
        button { display:none }
        nav { position:static; min-width:0; display:flex; flex-wrap:wrap; justify-content:flex-end;
          align-items:center; gap:6px 18px; padding:0; max-height:none; overflow:visible;
          background:transparent; box-shadow:none }
        nav a, nav .contact { display:block; padding:8px 0; font:700 13px/1.4 Arial,Helvetica,sans-serif;
          white-space:nowrap; border:0; border-radius:0; margin:0; color:#17382d; background:transparent }
        nav .extra { display:none }
        .desktop-label { display:inline }
        .mobile-label { display:none }
        nav a[aria-current="page"] { text-decoration:underline; text-decoration-color:#c49c53; text-underline-offset:6px }
      }
      @media (min-width:761px) and (max-width:1040px) {
        :host { flex-direction:column; justify-content:center; align-items:center; gap:5px; padding:12px 24px }
        nav { justify-content:center; gap:5px 15px }
        .name { text-align:center }
      }
    </style>
    <div class="row">
      <a class="name" href="/">THE GROWTH CONSULTANCY<small>BY ELLE LUNDY</small></a>
      <button type="button" aria-label="Menu" aria-controls="pages" aria-expanded="false">
        <svg width="26" height="26" viewBox="0 0 26 26" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" aria-hidden="true">
          <path class="open" d="M2 6h22M2 13h22M2 20h22"/><path class="close" d="M5 5l16 16M21 5L5 21"/>
        </svg>
      </button>
    </div>
    <nav id="pages" aria-label="Main navigation" hidden>
      <a href="/">Home</a>
      <a href="/speaking"><span class="desktop-label">Speaking</span><span class="mobile-label">Professional Speaking</span></a>
      <a href="/work-with-elle"><span class="desktop-label">Services</span><span class="mobile-label">Business &amp; Wealth Development</span></a>
      <a href="/starting-point">Starting Point</a>
      <a href="/books-resources">Books &amp; Resources</a>
      <a href="/training-digital-resources"><span class="desktop-label">Shop</span><span class="mobile-label">Shop Business Tools &amp; Training</span></a>
      <a href="/events">Events</a>
      <a class="contact" href="/work-with-elle#inquiry"><span class="desktop-label">Contact</span><span class="mobile-label">Contact Elle</span></a>
    </nav>`;
  const menu = root.querySelector('nav');
  const button = root.querySelector('button');
  const normalize = path => path.replace(/\.html$/, '').replace(/^\/index$/, '/');
  const paths = new Set([...menu.querySelectorAll('a')].map(a => a.pathname));
  for (const link of original.querySelectorAll('a[href]')) {
    const path = normalize(link.pathname);
    if (paths.has(path) || link.hostname !== location.hostname) continue;
    const extra = document.createElement('a');
    extra.className = 'extra';
    extra.href = link.href;
    extra.textContent = link.textContent.trim();
    menu.lastElementChild.before(extra);
    paths.add(path);
  }
  for (const a of menu.querySelectorAll('a')) {
    if (!a.hash && a.pathname === normalize(location.pathname)) a.setAttribute('aria-current','page');
  }
  function toggle(open) {
    button.setAttribute('aria-expanded',String(open));
    menu.hidden = !open;
  }
  button.onclick = () => toggle(menu.hidden);
  menu.addEventListener('click', () => { if (screen.matches) toggle(false); });
  document.addEventListener('keydown', e => {
    if (screen.matches && e.key === 'Escape' && !menu.hidden) { toggle(false); button.focus(); }
  });
  for (const event of ['click','focusin']) document.addEventListener(event, e => {
    if (screen.matches && !menu.hidden && !e.composedPath().includes(bar)) toggle(false);
  });
  window.addEventListener('pagehide', () => { if (screen.matches) toggle(false); });
  const offsets = document.createElement('style');
  offsets.textContent = '@media(max-width:760px){html{scroll-padding-top:78px}body>.skip:focus{z-index:10000}}';
  document.head.append(offsets);
  function resize() {
    if (screen.matches) {
      toggle(false);
      original.style.setProperty('display','none','important');
      bar.style.cssText = 'position:sticky;top:0;z-index:9999;width:100%;text-align:left;scroll-margin:0;box-sizing:border-box';
      original.before(bar);
    } else {
      original.style.setProperty('display','none','important');
      bar.style.cssText = 'position:relative;z-index:10;width:100%;text-align:left;box-sizing:border-box';
      if (!bar.isConnected) original.before(bar);
      menu.hidden = false;
      button.setAttribute('aria-expanded','false');
    }
  }
  screen.addEventListener('change', resize);
  resize();
})();
