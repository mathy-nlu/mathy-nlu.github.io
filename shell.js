(function (root) {
  'use strict';

  const PUBLIC_NAV_ITEMS = Object.freeze([
    { path: '/', vi: 'Trang chủ', en: 'Home', page: 'home' },
    { path: '/research', vi: 'Nghiên cứu', en: 'Research', page: 'research' },
    { path: '/activities', vi: 'Hoạt động', en: 'Activities', page: 'activities' },
    { path: '/people', vi: 'Thành viên', en: 'People', page: 'people' },
    { path: '/publications', vi: 'Công bố', en: 'Publications', page: 'publications' },
    { path: '/projects', vi: 'Dự án', en: 'Projects', page: 'projects' },
    { path: '/announcements', vi: 'Thông báo', en: 'Announcements', page: 'announcements' },
  ].map(Object.freeze));

  const copy = {
    vi: { skip: 'Bỏ qua đến nội dung chính', menu: 'Mở menu', closeMenu: 'Đóng menu', homeLabel: 'MATHY-NLU — Trang chủ', navLabel: 'Điều hướng chính', languageLabel: 'Chọn ngôn ngữ', navigate: 'Điều hướng', connect: 'Kết nối', currentSite: 'Website hiện tại', footerNote: 'MATHY-NLU' },
    en: { skip: 'Skip to main content', menu: 'Open menu', closeMenu: 'Close menu', homeLabel: 'MATHY-NLU — Home', navLabel: 'Primary navigation', languageLabel: 'Choose language', navigate: 'Navigate', connect: 'Connect', currentSite: 'Current website', footerNote: 'MATHY-NLU' },
  };
  let active = null;

  function normalizeLanguage(language) {
    return language === 'en' ? 'en' : 'vi';
  }

  function normalizePath(path) {
    const clean = String(path || '/').split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    return clean === '/index.html' ? '/' : clean;
  }

  function initPublicShell({ page, translations = {} } = {}) {
    if (active) active.destroy();
    const doc = root.document;
    let language = 'vi';
    let destroyed = false;
    const cleanup = [];
    const listen = (target, type, callback) => {
      if (!target) return;
      target.addEventListener(type, callback);
      cleanup.push(() => target.removeEventListener(type, callback));
    };
    const toggle = doc?.querySelector('[data-menu-toggle]');
    const navigation = doc?.querySelector('[data-navigation]');
    const all = (selector) => doc ? [...doc.querySelectorAll(selector)] : [];
    const current = PUBLIC_NAV_ITEMS.find((item) => item.page === page || item.path === page)?.path
      ?? normalizePath(root.location?.pathname);
    const dictionary = () => ({ ...copy[language], ...translations[language] });
    const setOpen = (open) => {
      navigation?.classList.toggle('is-open', open);
      toggle?.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-label', dictionary()[open ? 'closeMenu' : 'menu']);
    };
    const setLanguage = (value, initializing = false) => {
      if (destroyed) return;
      const selected = normalizeLanguage(value);
      if (!initializing && selected === language) return;
      language = selected;
      if (doc) doc.documentElement.lang = language;
      all('[data-nav-path]').forEach((link) => {
        const item = PUBLIC_NAV_ITEMS.find((item) => item.path === link.getAttribute('href'));
        if (!item) return;
        link.textContent = item[language];
        if (item.path === current) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      all('[data-language]').forEach((button) => {
        const pressed = button.dataset.language === language;
        button.classList.toggle('is-active', pressed);
        button.setAttribute('aria-pressed', String(pressed));
      });
      const strings = dictionary();
      all('[data-shell-i18n]').forEach((element) => {
        const text = strings[element.dataset.shellI18n];
        if (text) element.textContent = text;
      });
      all('[data-shell-aria-label]').forEach((element) => {
        const text = strings[element.dataset.shellAriaLabel];
        if (text) element.setAttribute('aria-label', text);
      });
      all('[data-language-switcher]').forEach((element) => element.setAttribute('aria-label', strings.languageLabel));
      setOpen(false);
      try { root.localStorage?.setItem('mathy-language', language); } catch (_) { /* Storage is optional. */ }
      if (doc) doc.dispatchEvent(new root.CustomEvent('mathy:languagechange', { detail: { language } }));
    };
    const controller = {
      get language() { return language; },
      setLanguage,
      destroy() {
        if (destroyed) return;
        destroyed = true;
        cleanup.forEach((remove) => remove());
        setOpen(false);
        doc?.documentElement.classList.remove('public-shell-ready');
        if (active === controller) active = null;
      },
    };
    active = controller;
    listen(toggle, 'click', () => setOpen(!navigation?.classList.contains('is-open')));
    all('[data-navigation] a').forEach((link) => listen(link, 'click', () => setOpen(false)));
    all('[data-language]').forEach((button) => listen(button, 'click', () => setLanguage(button.dataset.language)));
    listen(doc, 'keydown', (event) => {
      if (event.key === 'Escape' && navigation?.classList.contains('is-open')) {
        setOpen(false);
        toggle?.focus();
      }
    });
    listen(doc, 'click', (event) => {
      if (!navigation?.contains(event.target) && !toggle?.contains(event.target)) setOpen(false);
    });
    let stored;
    try { stored = root.localStorage?.getItem('mathy-language'); } catch (_) { /* Use Vietnamese. */ }
    doc?.documentElement.classList.add('public-shell-ready');
    setLanguage(stored, true);
    all('[data-current-year]').forEach((element) => { element.textContent = String(new Date().getFullYear()); });
    return controller;
  }

  const api = { PUBLIC_NAV_ITEMS, initPublicShell, normalizeLanguage };
  root.MathyShell = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
