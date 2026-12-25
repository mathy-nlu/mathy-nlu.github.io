(function (root) {
  'use strict';

  const routes = { activities: 'updates', projects: 'projects', announcements: 'opportunities' };
  const labels = { vi: { updates: 'Hoạt động', projects: 'Dự án', opportunities: 'Thông báo' }, en: { updates: 'Activities', projects: 'Projects', opportunities: 'Announcements' } };
  const copy = {
    vi: { loading: 'Đang tải nội dung…', empty: 'Nội dung đang được cập nhật.', error: 'Chưa thể tải nội dung lúc này.', missing: 'Không tìm thấy nội dung.', detail: 'Chi tiết', read: 'Xem chi tiết', external: 'Xem liên kết', back: 'Về danh mục', gallery: 'Bộ sưu tập ảnh' },
    en: { loading: 'Loading content…', empty: 'Content is being updated.', error: 'Content is temporarily unavailable.', missing: 'Content not found.', detail: 'Details', read: 'View details', external: 'View link', back: 'Back to collection', gallery: 'Image gallery' },
  };
  const languageKey = (language) => language === 'en' ? 'en' : 'vi';
  const text = (value) => typeof value === 'string' ? value : '';
  const safeSlug = (value) => typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
  function localized(item, field, language) {
    const preferred = languageKey(language) === 'en' ? 'En' : 'Vi';
    const value = text(item?.[field + preferred]);
    return value.trim() ? value : text(item?.[field + (preferred === 'En' ? 'Vi' : 'En')]);
  }
  function https(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch (_) { return ''; }
  }
  function imagePath(value) {
    if (typeof value !== 'string') return '';
    return /^\/media\/[a-f0-9-]{36}\.(?:jpg|png|webp)$/.test(value) || /^\/assets\/members\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp)$/.test(value) ? value : https(value);
  }
  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? value : '';
  }
  function collectionLabel(type, language) {
    return labels[languageKey(language)][routes[type] || type] || '';
  }
  function itemDestination(item, routeType, language) {
    if (!Object.hasOwn(routes, routeType)) return null;
    if (routeType === 'activities' || localized(item, 'body', language).trim()) {
      if (!safeSlug(item?.slug)) return null;
      const slug = encodeURIComponent(item.slug);
      return { href: globalThis.MathyPages ? `/detail.html?type=${routeType}&slug=${slug}` : `/${routeType}/${slug}`, external: false };
    }
    const href = https(item?.link);
    return href ? { href, external: true } : null;
  }
  function collectionView(items, type, language) {
    const route = Object.keys(routes).find((key) => key === type || routes[key] === type);
    const order = (item) => typeof item?.sortOrder === 'number' && Number.isFinite(item.sortOrder) ? item.sortOrder : 0;
    return (Array.isArray(items) ? items : []).map((item, position) => ({ item, position, date: validDate(item?.date) }))
      .sort((a, b) => b.date.localeCompare(a.date) || order(a.item) - order(b.item) || a.position - b.position)
      .map(({ item, date }) => ({ slug: text(item?.slug), title: localized(item, 'title', language), summary: localized(item, 'summary', language), category: localized(item, 'category', language), date, imageUrl: imagePath(item?.imageUrl), destination: itemDestination(item, route, language) }));
  }
  function detailView(item, language) {
    return {
      title: localized(item, 'title', language), summary: localized(item, 'summary', language),
      bodyParagraphs: localized(item, 'body', language).replace(/\r\n?/g, '\n').split(/\n[\t ]*\n+/).filter((part) => part.trim()),
      category: localized(item, 'category', language), date: validDate(item?.date), link: https(item?.link), imageUrl: imagePath(item?.imageUrl),
      gallery: (Array.isArray(item?.gallery) ? item.gallery : []).map(imagePath).filter(Boolean),
    };
  }

  function boot() {
    const doc = root.document;
    const page = doc.body.dataset.collectionPage;
    const isDetail = doc.body.hasAttribute('data-detail-page');
    if (!page && !isDetail) return;
    const parts = root.location.pathname.replace(/\/$/, '').split('/');
    const params = isDetail && root.MathyPages ? new URLSearchParams(root.location.search) : null;
    const route = isDetail ? (params ? params.get('type') : parts[1]) : page;
    const slug = isDetail ? (params ? params.get('slug') : parts[2]) : '';
    const type = routes[route];
    const content = doc.querySelector('[data-content]');
    const state = doc.querySelector('[data-content-state]');
    const heading = doc.querySelector('[data-content-title]');
    const intro = doc.querySelector('[data-collection-intro]');
    const vietnameseIntro = intro?.textContent;
    let language = 'vi';
    let groups = null;
    let status = 'loading';
    const element = (tag, className, value) => {
      const node = doc.createElement(tag);
      if (className) node.className = className;
      if (value != null) node.textContent = value;
      return node;
    };
    const appendImage = (parent, source, title, className) => {
      if (!source) return;
      const image = element('img', className);
      image.alt = title;
      image.loading = 'lazy';
      image.addEventListener('error', () => {
        image.remove();
        if (parent.className === 'content-gallery' && !parent.childNodes.length) parent.remove();
      }, { once: true });
      image.src = root.MathyPages?.image(source) ?? source;
      parent.append(image);
    };
    const metadata = (parent, view) => {
      const meta = element('div', 'content-meta');
      if (view.category) meta.append(element('span', '', view.category));
      if (view.date) {
        const date = element('time', '', view.date);
        date.dateTime = view.date;
        meta.append(date);
      }
      if (meta.childNodes.length) parent.append(meta);
    };
    const action = (parent, destination, label) => {
      if (!destination) return;
      const link = element('a', 'content-action', label);
      link.href = destination.href;
      if (destination.external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      parent.append(link);
    };
    function render() {
      if (intro) {
        intro.textContent = language === "en" ? intro.dataset.en : vietnameseIntro;
        const description = doc.querySelector('meta[name="description"]');
        if (description) description.content = intro.textContent;
      }
      const strings = copy[language];
      const label = collectionLabel(type, language);
      heading.textContent = label || strings.detail;
      doc.title = `${heading.textContent} — MATHY-NLU`;
      content.replaceChildren();
      state.hidden = false;
      state.textContent = strings[status] || '';
      if (status !== 'ready') return;
      const items = Array.isArray(groups?.[type]) ? groups[type] : [];
      if (isDetail) {
        const item = items.find((value) => value.slug === slug && value.type === type);
        if (!item) { state.textContent = strings.missing; return; }
        const view = detailView(item, language);
        heading.textContent = view.title;
        doc.title = `${view.title} — MATHY-NLU`;
        const article = element('article', 'content-article');
        action(article, { href: `/${route}`, external: false }, `${strings.back}: ${label}`);
        metadata(article, view);
        if (view.summary) article.append(element('p', 'content-summary', view.summary));
        appendImage(article, view.imageUrl, view.title, 'content-cover');
        const body = element('div', 'content-body');
        view.bodyParagraphs.forEach((paragraph) => body.append(element('p', '', paragraph)));
        article.append(body);
        action(article, view.link ? { href: view.link, external: true } : null, strings.external);
        const gallery = element('section', 'content-gallery');
        gallery.setAttribute('aria-label', strings.gallery);
        view.gallery.forEach((source) => appendImage(gallery, source, view.title, ''));
        if (gallery.childNodes.length) article.append(gallery);
        content.append(article);
      } else {
        const views = collectionView(items, type, language);
        if (!views.length) { state.textContent = strings.empty; return; }
        views.forEach((view) => {
          const card = element('article', 'content-card');
          if (route !== 'activities') appendImage(card, view.imageUrl, '', 'content-card-image');
          metadata(card, view);
          const title = element('h2');
          if (route === 'activities' && view.destination) {
            const link = element('a', '', view.title);
            link.href = view.destination.href;
            title.append(link);
          } else title.textContent = view.title;
          card.append(title);
          if (view.summary) card.append(element('p', '', view.summary));
          if (route !== 'activities') action(card, view.destination, view.destination?.external ? strings.external : strings.read);
          content.append(card);
        });
      }
      state.hidden = true;
    }
    doc.addEventListener('mathy:languagechange', (event) => { language = languageKey(event.detail?.language); render(); });
    root.MathyShell.initPublicShell({ page: route });
    root.fetch(root.MathyPages?.api ?? '/api/public/content', { headers: { accept: 'application/json' } }).then((response) => {
      if (!response.ok) throw new Error('content unavailable');
      return response.json();
    }).then((payload) => { groups = payload.content; status = 'ready'; render(); }).catch(() => { status = 'error'; render(); });
  }

  const api = { collectionView, detailView, itemDestination, collectionLabel };
  root.MathyContentPages = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root.document) {
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  }
})(globalThis);
