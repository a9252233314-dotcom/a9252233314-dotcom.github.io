
(() => {
  'use strict';

  const models = window.furniturePairs;
  const categories = { all: 'Все модели', sofa: 'Диваны', chair: 'Кресла', set: 'Комплекты', new: 'Новая партия' };
  const categoryName = { sofa: 'Диван', chair: 'Кресло', set: 'Комплект' };
  const formatName = { photo: 'Фото', model: '3D и схемы', video: 'Видео' };
  const pageSize = 24;
  const cardList = document.querySelector('#cards');
  const types = document.querySelector('#types');
  const search = document.querySelector('#search');
  const format = document.querySelector('#format');
  const sort = document.querySelector('#sort');
  const sized = document.querySelector('#sized');
  const more = document.querySelector('#more');
  const count = document.querySelector('#count');
  const details = document.querySelector('#details');
  const detailTitle = document.querySelector('#detail-title');
  const detailMeta = document.querySelector('#detail-meta');
  const detailBody = document.querySelector('#detail-body');
  let selectedType = new URLSearchParams(location.search).get('batch') === 'new' ? 'new' : 'all';
  let visible = pageSize;
  let origin;
  let previousHash = '';

  function element(tag, css, content) {
    const node = document.createElement(tag);
    if (css) node.className = css;
    if (content) node.textContent = content;
    return node;
  }

  function button(caption, css, action) {
    const node = element('button', css, caption);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function link(url, caption) {
    const node = element('a', '', caption);
    node.href = url;
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
    return node;
  }

  function normalize(value) {
    return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ё/g, 'е');
  }

  function modelMeta(model) {
    return `${categoryName[model.type]} · ${model.source} · ${formatName[model.format]}`;
  }

  function photos(model, action, eager = false) {
    const wrap = element('div', model.media.length > 1 ? 'media is-pair' : 'media');
    for (const media of model.media) {
      const figure = element('figure');
      const target = action ? button('', '', action) : link(media.path, '');
      const image = element('img');
      image.src = media.path;
      image.alt = `${media.label} · ${model.title}`;
      image.decoding = 'async';
      image.loading = eager ? 'eager' : 'lazy';
      target.append(image);
      figure.append(target, element('figcaption', '', media.label));
      wrap.append(figure);
    }
    return wrap;
  }

  function sources(model) {
    const list = element('div', 'source-links');
    for (const source of model.links) list.append(link(source.url, source.label));
    return list;
  }

  function measurementList(model) {
    const list = element('dl', 'measurements');
    for (const item of model.dimensions) {
      const row = element('div');
      row.append(element('dt', '', item.label), element('dd', '', item.value));
      if (item.url) row.append(link(item.url, 'Данные источника'));
      list.append(row);
    }
    return list;
  }

  function showDetails(model) {
    origin = document.activeElement;
    if (!details.open) previousHash = location.hash.startsWith('#model-') ? '' : location.hash;
    detailTitle.textContent = model.title;
    detailMeta.textContent = modelMeta(model);
    const info = element('div', 'detail-sections');
    const proof = element('section');
    proof.append(element('h3', '', 'Сопоставление'), element('p', '', model.note), sources(model));
    info.append(proof);
    if (model.dimensions.length) {
      const dimensions = element('section');
      dimensions.append(element('h3', '', 'Размеры'), measurementList(model));
      info.append(dimensions);
    }
    detailBody.replaceChildren(photos(model, null, true), info);
    history.replaceState(null, '', `#model-${model.id}`);
    if (!details.open) details.showModal();
    details.scrollTop = 0;
  }

  function makeCard(model, index) {
    const article = element('article', 'card');
    const open = () => showDetails(model);
    const info = element('div', 'card-info');
    const heading = element('h3', 'card-title');
    heading.append(button(model.title, '', open));
    info.append(element('p', 'card-source', modelMeta(model)), heading);
    if (model.dimensions.length) {
      const size = model.dimensions[0];
      const summary = element('p', 'card-dimension');
      summary.append(element('span', '', size.label), element('strong', '', size.value));
      if (model.dimensions.length > 1) summary.append(element('span', '', `+ ${model.dimensions.length - 1}`));
      info.append(summary);
    }
    const actions = element('div', 'source-links');
    actions.append(button('Открыть пару', 'button button-outline', open), link(model.links[0].url, 'Источник'));
    info.append(actions);
    article.append(photos(model, open, index < 2), info);
    return article;
  }

  function filteredModels() {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    const matches = models.filter(model => {
      const fields = [model.title, model.source, categoryName[model.type], model.tags].join(' ');
      const typeMatches = selectedType === 'new' ? model.newItem : selectedType === 'all' || model.type === selectedType;
      return typeMatches &&
        (!format.value || model.format === format.value) &&
        (!sized.checked || model.dimensions.length > 0) &&
        words.every(word => normalize(fields).includes(word));
    });
    if (sort.value === 'name') matches.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    if (sort.value === 'width') matches.sort((a, b) => (a.width || Infinity) - (b.width || Infinity) || a.title.localeCompare(b.title, 'ru'));
    return matches;
  }

  function render() {
    const matches = filteredModels();
    const subset = matches.slice(0, visible);
    const fragment = document.createDocumentFragment();
    subset.forEach((model, index) => fragment.append(makeCard(model, index)));
    if (!subset.length) fragment.append(element('p', 'empty', 'По этим фильтрам пары не найдены.'));
    cardList.replaceChildren(fragment);
    count.textContent = `Найдено ${matches.length} из ${models.length}`;
    more.hidden = subset.length >= matches.length;
    more.textContent = `Показать ещё ${Math.min(pageSize, matches.length - subset.length)}`;
  }

  function applyFilters() {
    visible = pageSize;
    render();
  }

  for (const [key, title] of Object.entries(categories)) {
    const control = button(title, '', () => {
      selectedType = key;
      for (const tab of types.children) tab.setAttribute('aria-pressed', String(tab.dataset.type === key));
      applyFilters();
    });
    control.dataset.type = key;
    control.setAttribute('aria-pressed', String(key === selectedType));
    types.append(control);
  }

  search.addEventListener('input', applyFilters);
  for (const control of [format, sort, sized]) control.addEventListener('change', applyFilters);
  more.addEventListener('click', () => { visible += pageSize; render(); });
  document.querySelector('#close-detail').addEventListener('click', () => details.close());
  details.addEventListener('click', event => { if (event.target === details) details.close(); });
  details.addEventListener('close', () => {
    if (location.hash.startsWith('#model-')) history.replaceState(null, '', previousHash || location.pathname + location.search);
    if (origin && origin.isConnected) origin.focus({ preventScroll: true });
  });

  const hero = models.find(model => model.hero) || models[0];
  const feature = document.querySelector('#hero-example');
  const heroCaption = element('p', 'hero-caption');
  heroCaption.append(button(hero.title, '', () => showDetails(hero)), link(hero.links[0].url, hero.source));
  feature.append(photos(hero, () => showDetails(hero), true), heroCaption);

  render();
  const initialModel = models.find(model => `#model-${model.id}` === location.hash);
  if (initialModel) showDetails(initialModel);
})();

