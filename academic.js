const academicTranslations = {
  vi: {
    skip: 'Bỏ qua đến nội dung chính', home: 'Trang chủ', research: 'Nghiên cứu', people: 'Thành viên', navLabel: 'Điều hướng chính', filtersLabel: 'Bộ lọc công bố',
    publications: 'Công bố', updates: 'Hoạt động', opportunities: 'Thông báo', menu: 'Mở menu',
    language: 'Chọn ngôn ngữ', loading: 'Đang tải nội dung…', loadError: 'Chưa thể tải nội dung lúc này.',
    empty: 'Nội dung đang được cập nhật.', viewDetails: 'Xem chi tiết', footerNote: 'Science for water · Knowledge for resilience',
    researchHeroTitle: 'Nghiên cứu',
    researchHeroLead: 'Tìm hiểu các hướng nghiên cứu của nhóm qua từng dự án.',
    questionsKicker: 'Tra cứu', questionsTitle: 'Thông tin nghiên cứu và các danh mục liên quan.',
    q1Tag: 'Nghiên cứu', q1Title: 'Thông tin nghiên cứu', q1Body: 'Tìm hiểu cách nhóm nghiên cứu dòng chảy, lũ và hạn ở các quy mô khác nhau.',
    q2Tag: 'Dự án', q2Title: 'Danh mục dự án', q2Body: 'Các đề tài trải từ thay đổi dài hạn của dòng chảy đến đánh giá lũ ở miền Trung Việt Nam.',
    q3Tag: 'Công bố', q3Title: 'Danh mục công bố', q3Body: 'Tìm bài báo về dữ liệu mưa, mô hình dòng chảy và hạn thủy văn.',
    methodsKicker: 'Danh mục nội dung', methodsTitle: 'Tìm nội dung theo trang.',
    m1Title: 'Nghiên cứu', m1Body: 'Thông tin nghiên cứu và dự án.',
    m2Title: 'Hoạt động', m2Body: 'Các hoạt động đã công khai.',
    m3Title: 'Công bố', m3Body: 'Danh mục công bố theo năm và chủ đề.',
    m4Title: 'Dự án', m4Body: 'Danh mục và thông tin dự án.',
    projectsKicker: 'Dự án', projectsTitle: 'Danh mục dự án.',
    researchCta: 'Tra cứu danh mục công bố.', researchCtaButton: 'Đến trang Công bố',
    peopleHeroTitle: 'Thành viên',
    peopleHeroLead: 'Xem danh sách thành viên, vai trò và hồ sơ học thuật của từng người.',
    peopleIntroKicker: 'Đội ngũ', peopleIntroTitle: 'Danh sách thành viên.',
    peopleIntroBody: 'Xem thông tin trong các hồ sơ dưới đây.',
    peopleCta: 'Xem các thông tin và thông báo.', peopleCtaButton: 'Xem thông báo', academicProfile: 'Hồ sơ học thuật',
    publicationsHeroTitle: 'Công bố',
    publicationsHeroLead: 'Tra cứu các công trình nghiên cứu của nhóm theo năm công bố hoặc chủ đề.',
    publicationsIntroKicker: 'Danh mục', publicationsIntroTitle: 'Tìm theo năm hoặc chủ đề.',
    filterYear: 'Năm', filterCategory: 'Chủ đề', allYears: 'Tất cả năm', allCategories: 'Tất cả chủ đề', resetFilters: 'Xóa bộ lọc',
    noResults: 'Không có công bố phù hợp với bộ lọc này.', publicationSingular: 'công bố', publicationPlural: 'công bố',
  },
  en: {
    skip: 'Skip to main content', home: 'Home', research: 'Research', people: 'People', navLabel: 'Main navigation', filtersLabel: 'Publication filters',
    publications: 'Publications', updates: 'Updates', opportunities: 'Announcements', menu: 'Open menu',
    language: 'Choose language', loading: 'Loading content…', loadError: 'Content is temporarily unavailable.',
    empty: 'Content is being updated.', viewDetails: 'View details', footerNote: 'Science for water · Knowledge for resilience',
    researchHeroTitle: 'Research',
    researchHeroLead: 'Explore the group’s research interests through its projects.',
    questionsKicker: 'Browse', questionsTitle: 'Research information and related collections.',
    q1Tag: 'Research', q1Title: 'Research information', q1Body: 'Explore how the group studies streamflow, floods and drought across scales.',
    q2Tag: 'Projects', q2Title: 'Project collection', q2Body: 'Projects range from long-term shifts in river flow to flood assessment in central Vietnam.',
    q3Tag: 'Publications', q3Title: 'Publication collection', q3Body: 'Find papers on rainfall data, streamflow modelling and hydrological drought.',
    methodsKicker: 'Content collections', methodsTitle: 'Find content by page.',
    m1Title: 'Research', m1Body: 'Research information and projects.',
    m2Title: 'Activities', m2Body: 'Published activity entries.',
    m3Title: 'Publications', m3Body: 'Publications by year and topic.',
    m4Title: 'Projects', m4Body: 'Project entries and information.',
    projectsKicker: 'Projects', projectsTitle: 'Project collection.',
    researchCta: 'Browse the publication collection.', researchCtaButton: 'View Publications',
    peopleHeroTitle: 'People',
    peopleHeroLead: 'Browse group members, their roles and their academic profiles.',
    peopleIntroKicker: 'The team', peopleIntroTitle: 'People directory.',
    peopleIntroBody: 'Browse information in the profiles below.',
    peopleCta: 'Browse information and announcements.', peopleCtaButton: 'View announcements', academicProfile: 'Academic profile',
    publicationsHeroTitle: 'Publications',
    publicationsHeroLead: 'Search the group’s publications by year or topic.',
    publicationsIntroKicker: 'The collection', publicationsIntroTitle: 'Browse by year or topic.',
    filterYear: 'Year', filterCategory: 'Topic', allYears: 'All years', allCategories: 'All topics', resetFilters: 'Reset filters',
    noResults: 'No publications match these filters.', publicationSingular: 'publication', publicationPlural: 'publications',
  },
};

function normalizeLanguage(language) {
  return language === 'en' || language === 'vi' ? language : 'vi';
}

function localizedField(item, field, language) {
  const selected = normalizeLanguage(language);
  const preferred = selected === 'en' ? `${field}En` : `${field}Vi`;
  const fallback = selected === 'en' ? `${field}Vi` : `${field}En`;
  return item?.[preferred] || item?.[fallback] || '';
}

function getInitials(name) {
  const words = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return 'M';
  if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase('vi');
  return `${words[0][0]}${words[words.length - 1][0]}`.toLocaleUpperCase('vi');
}

function researchProjectView(item, language) {
  const pages = typeof module !== 'undefined' && module.exports ? require('./content-pages.js') : globalThis.MathyContentPages;
  return {
    title: localizedField(item, 'title', language),
    summary: localizedField(item, 'summary', language),
    category: localizedField(item, 'category', language),
    date: item?.date || '',
    destination: pages.itemDestination(item, 'projects', language),
  };
}

function peopleCardView(item, language) {
  const name = localizedField(item, 'title', language);
  const imageUrl = item?.imageUrl || '';
  return {
    name,
    role: localizedField(item, 'category', language),
    summary: localizedField(item, 'summary', language),
    link: item?.link || '',
    imageUrl,
    initials: getInitials(name),
    usesImage: Boolean(imageUrl),
  };
}

function portraitState(imageUrl, failed = false) {
  const showImage = Boolean(imageUrl) && !failed;
  return { showImage, showInitials: !showImage };
}

function groupPeople(items, configuredKeys = [], language = 'vi') {
  const list = Array.isArray(items) ? items : [];
  const preferred = Array.isArray(configuredKeys) ? configuredKeys : [];
  const groups = new Map();
  for (const item of list) {
    // Canonical normalization belongs to the Worker; legacy records use exact text.
    const key = item.roleKey ?? (String(item.categoryVi || '').trim() || String(item.categoryEn || '').trim());
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  const order = (item) => Number.isFinite(Number(item.sortOrder)) ? Number(item.sortOrder) : 0;
  const keys = new Set([...preferred.filter(Boolean), ...[...groups.keys()].filter(Boolean).sort(), '']);
  const result = [];
  for (const key of keys) {
    const members = groups.get(key);
    if (!members) continue;
    members.sort((a, b) => order(a) - order(b));
    const labelFor = field => members.find(item => item[field]?.trim())?.[field].trim();
    const label = language === 'en'
      ? labelFor('categoryEn') || labelFor('categoryVi') || 'Other members'
      : labelFor('categoryVi') || labelFor('categoryEn') || 'Thành viên khác';
    result.push({ key, label, items: members });
  }
  return result;
}

function publicationFacets(items, language) {
  const list = Array.isArray(items) ? items : [];
  const years = [...new Set(list.map((item) => String(item?.date || '').slice(0, 4)).filter((year) => /^\d{4}$/.test(year)))].sort((a, b) => b.localeCompare(a));
  const categories = [...new Set(list.map((item) => localizedField(item, 'category', language)).filter(Boolean))].sort((a, b) => a.localeCompare(b, language));
  return { years, categories };
}

function filterPublications(items, filters = {}, language = 'vi') {
  const year = String(filters.year || '');
  const category = String(filters.category || '');
  return (Array.isArray(items) ? [...items] : [])
    .filter((item) => !year || String(item?.date || '').startsWith(year))
    .filter((item) => !category || localizedField(item, 'category', language) === category)
    .sort((a, b) => String(b?.date || '').localeCompare(String(a?.date || '')));
}

function filtersForLanguageChange(filters = {}, previousLanguage, nextLanguage) {
  return {
    year: String(filters.year || ''),
    category: normalizeLanguage(previousLanguage) === normalizeLanguage(nextLanguage) ? String(filters.category || '') : '',
  };
}

function publicationStatus(source, selected, language) {
  const copy = academicTranslations[normalizeLanguage(language)];
  const sourceCount = Array.isArray(source) ? source.length : 0;
  const selectedCount = Array.isArray(selected) ? selected.length : 0;
  return {
    showEmpty: sourceCount === 0,
    showNoResults: sourceCount > 0 && selectedCount === 0,
    emptyMessage: copy.empty,
    noResultsMessage: copy.noResults,
  };
}

function createPublicationCard(item, language) {
  const article = document.createElement('article');
  article.className = 'publication-card';
  const category = document.createElement('p');
  category.className = 'academic-kicker';
  category.textContent = localizedField(item, 'category', language);
  const title = document.createElement('h3');
  title.textContent = localizedField(item, 'title', language);
  const summary = document.createElement('p');
  summary.textContent = localizedField(item, 'summary', language);
  article.append(category, title, summary);
  if (item?.link) {
    const link = document.createElement('a');
    link.className = 'academic-link';
    link.href = item.link;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = academicTranslations[normalizeLanguage(language)].viewDetails;
    article.append(link);
  }
  return article;
}

let publicationSource = [];
let publicationFilters = { year: '', category: '' };

function fillPublicationSelect(select, values, defaultLabel, selected) {
  if (!select) return;
  const first = document.createElement('option');
  first.value = '';
  first.textContent = defaultLabel;
  select.replaceChildren(first, ...values.map((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    return option;
  }));
  select.value = values.includes(selected) ? selected : '';
}

function renderPublications(items, language, filters = publicationFilters) {
  const container = document.querySelector('[data-publication-list]');
  if (!container) return;
  publicationSource = Array.isArray(items) ? items : [];
  publicationFilters = { year: String(filters.year || ''), category: String(filters.category || '') };
  const selected = filterPublications(publicationSource, publicationFilters, language);
  const facets = publicationFacets(publicationSource, language);
  const copy = academicTranslations[normalizeLanguage(language)];
  fillPublicationSelect(document.querySelector('[data-publication-year]'), facets.years, copy.allYears, publicationFilters.year);
  fillPublicationSelect(document.querySelector('[data-publication-category]'), facets.categories, copy.allCategories, publicationFilters.category);
  const byYear = new Map();
  for (const item of selected) {
    const year = String(item?.date || '').slice(0, 4) || '—';
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push(item);
  }
  container.replaceChildren(...[...byYear.entries()].map(([year, yearItems]) => {
    const section = document.createElement('section');
    section.className = 'publication-year';
    const heading = document.createElement('h2');
    heading.textContent = year;
    const list = document.createElement('div');
    list.className = 'publication-list';
    list.append(...yearItems.map((item) => createPublicationCard(item, language)));
    section.append(heading, list);
    return section;
  }));
  const count = document.querySelector('[data-publication-count]');
  if (count) count.textContent = `${selected.length} ${selected.length === 1 ? copy.publicationSingular : copy.publicationPlural}`;
  const status = publicationStatus(publicationSource, selected, language);
  const state = document.querySelector('[data-page-state]');
  if (state) {
    state.hidden = !status.showEmpty;
    state.textContent = status.emptyMessage;
  }
  const noResults = document.querySelector('[data-no-results]');
  if (noResults) {
    noResults.hidden = !status.showNoResults;
    noResults.textContent = status.noResultsMessage;
  }
}

function setupPublicationFilters() {
  const year = document.querySelector('[data-publication-year]');
  const category = document.querySelector('[data-publication-category]');
  const reset = document.querySelector('[data-publication-reset]');
  if (!year || !category || !reset || reset.dataset.ready) return;
  const update = () => {
    publicationFilters = { year: year.value, category: category.value };
    renderPublications(publicationSource, document.documentElement.lang, publicationFilters);
  };
  year.addEventListener('change', update);
  category.addEventListener('change', update);
  reset.addEventListener('click', () => {
    publicationFilters = { year: '', category: '' };
    renderPublications(publicationSource, document.documentElement.lang, publicationFilters);
  });
  reset.dataset.ready = 'true';
}

function createPeopleCard(item, language) {
  const view = peopleCardView(item, language);
  const article = document.createElement('article');
  article.className = 'people-card';
  const portrait = document.createElement('div');
  portrait.className = 'people-portrait';
  const monogram = document.createElement('span');
  monogram.setAttribute('aria-hidden', 'true');
  monogram.textContent = view.initials;
  if (view.usesImage) {
    const image = document.createElement('img');
    image.src = globalThis.MathyPages?.image(view.imageUrl) ?? view.imageUrl;
    image.alt = view.name;
    image.loading = 'lazy';
    monogram.hidden = true;
    image.addEventListener('error', () => {
      image.hidden = true;
      monogram.hidden = false;
    }, { once: true });
    portrait.append(image, monogram);
  } else {
    portrait.append(monogram);
  }
  const body = document.createElement('div');
  body.className = 'people-card-body';
  const role = document.createElement('p');
  role.className = 'academic-kicker';
  role.textContent = view.role;
  const name = document.createElement('h3');
  name.textContent = view.name;
  const summary = document.createElement('p');
  summary.textContent = view.summary;
  body.append(role, name, summary);
  if (view.link) {
    const link = document.createElement('a');
    link.className = 'academic-link';
    link.href = view.link;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = academicTranslations[normalizeLanguage(language)].academicProfile;
    body.append(link);
  }
  article.append(portrait, body);
  return article;
}

function renderPeople(items, language, configuredKeys) {
  const container = document.querySelector('[data-people-groups]');
  const state = document.querySelector('[data-page-state]');
  if (!container) return;
  const groups = groupPeople(items, configuredKeys, language);
  container.replaceChildren(...groups.map((group) => {
    const section = document.createElement('section');
    section.className = 'people-group';
    const title = document.createElement('h2');
    title.textContent = group.label;
    const grid = document.createElement('div');
    grid.className = 'people-grid';
    grid.append(...group.items.map((item) => createPeopleCard(item, language)));
    section.append(title, grid);
    return section;
  }));
  if (state) {
    state.hidden = groups.length > 0;
    state.textContent = academicTranslations[normalizeLanguage(language)].empty;
  }
}

function createResearchCard(item, language) {
  const view = researchProjectView(item, language);
  const article = document.createElement('article');
  article.className = 'content-card project-card';
  const meta = document.createElement('div');
  meta.className = 'content-meta';
  const category = document.createElement('span');
  category.textContent = view.category;
  const date = document.createElement('time');
  date.dateTime = view.date;
  date.textContent = view.date;
  if (view.category) meta.append(category);
  if (view.date) meta.append(date);
  const title = document.createElement('h3');
  title.textContent = view.title;
  const summary = document.createElement('p');
  summary.textContent = view.summary;
  article.append(meta, title, summary);
  if (view.destination) {
    const link = document.createElement('a');
    link.className = 'content-action';
    link.href = view.destination.href;
    if (view.destination.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.textContent = academicTranslations[normalizeLanguage(language)].viewDetails;
    article.append(link);
  }
  return article;
}

function renderResearch(projects, language) {
  const container = document.querySelector('[data-project-list]');
  const state = document.querySelector('[data-page-state]');
  if (!container) return;
  const items = Array.isArray(projects) ? projects : [];
  container.replaceChildren(...items.map((item) => createResearchCard(item, language)));
  if (state) {
    state.hidden = items.length > 0;
    state.textContent = academicTranslations[normalizeLanguage(language)].empty;
  }
}

let academicContent = null;
let academicSettings = {};

let academicLanguage = 'vi';

function setAcademicLanguage(language) {
  const previous = academicLanguage;
  const selected = normalizeLanguage(language);
  if (document.body?.dataset.academicPage === 'publications') {
    publicationFilters = filtersForLanguageChange(publicationFilters, previous, selected);
  }
  academicLanguage = selected;
  const description = document.querySelector('meta[name="description"]');
  const lead = academicTranslations[selected][document.body?.dataset.academicPage + 'HeroLead'];
  if (description && lead) description.content = lead;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = academicTranslations[selected][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    const value = academicTranslations[selected][element.dataset.i18nAriaLabel];
    if (value) element.setAttribute('aria-label', value);
  });
  if (academicContent) renderCurrentAcademicPage(academicContent, selected);
}

async function loadAcademicContent() {
  const state = document.querySelector('[data-page-state]');
  try {
    const response = await fetch(globalThis.MathyPages?.api ?? '/api/public/content', { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error('content request failed');
    const body = await response.json();
    academicContent = body.content && typeof body.content === 'object' ? body.content : {};
    academicSettings = body.settings && typeof body.settings === 'object' ? body.settings : {};
    if (state) state.hidden = true;
    document.dispatchEvent(new CustomEvent('mathy:content', { detail: { content: academicContent, language: document.documentElement.lang } }));
  } catch (_) {
    if (state) {
      state.hidden = false;
      state.textContent = academicTranslations[normalizeLanguage(document.documentElement.lang)].loadError;
    }
  }
}

function renderCurrentAcademicPage(content, language) {
  const page = document.body?.dataset.academicPage;
  if (page === 'research') renderResearch(content?.projects, language);
  if (page === 'people') renderPeople(content?.people, language, academicSettings.peopleRoleOrder);
  if (page === 'publications') {
    setupPublicationFilters();
    renderPublications(content?.publications, language, publicationFilters);
  }
}

function bootAcademicPage() {
  globalThis.MathyShell.initPublicShell({ page: document.body?.dataset.academicPage });
  loadAcademicContent();
}

globalThis.MathyAcademic = { groupPeople, peopleCardView, createPeopleCard };

if (typeof document !== 'undefined' && document.body?.dataset.academicPage) {
  document.addEventListener('mathy:content', (event) => renderCurrentAcademicPage(event.detail.content, event.detail.language));
  document.addEventListener('mathy:languagechange', (event) => setAcademicLanguage(event.detail.language));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootAcademicPage);
  else bootAcademicPage();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { academicTranslations, normalizeLanguage, localizedField, getInitials, researchProjectView, peopleCardView, createPeopleCard, portraitState, groupPeople, publicationFacets, filterPublications, filtersForLanguageChange, publicationStatus };
}
