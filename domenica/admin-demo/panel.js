async function loadPanel() {
  const response = await fetch('./data');
  if (!response.ok) throw new Error('Load failed');
  return response.json();
}

async function saveShade(values) {
  const response = await fetch('./shade', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error('Save failed');
  return response.json();
}

const store = document.body.hasAttribute('data-demo') ? await import('./store.js') : { loadPanel, saveShade };

const requestList = document.getElementById('requests');
const loadStatus = document.getElementById('load-status');

async function preparePhoto(file) {
  const source = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = source;
    await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = Math.min(side, 960);
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, (img.naturalWidth-side)/2, (img.naturalHeight-side)/2,
      side, side, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.92);
  } finally {
    URL.revokeObjectURL(source);
  }
}

function startEditor({ palette, shades }) {
  const form = document.getElementById('editor');
  const code = form.querySelector('#code');
  const stock = form.querySelector('#stock');
  const preview = form.querySelector('#preview');
  const feedback = form.querySelector('#feedback');
  const save = form.querySelector('[type=submit]');
  const cancel = form.querySelector('#cancel');
  const files = [...form.querySelectorAll('[type=file]')];
  let photo = '';
  let busy = false;
  function refresh() {
    const dirty = Boolean(photo) || stock.value !== (shades[code.value]?.stock ?? 'unknown');
    code.disabled = busy || dirty;
    save.disabled = busy || !dirty;
    cancel.hidden = !dirty;
    cancel.disabled = stock.disabled = busy;
    files.forEach(input => { input.disabled = busy; });
  }
  function materialOf(code) { return palette.find(shade => shade.code === code)?.material ?? 'alba'; }
  function nameOf(code) { return { alba: 'Alba', velour: 'Велюр', yanki: 'YANKI' }[materialOf(code)]; }
  function showSaved() {
    photo = '';
    const current = shades[code.value];
    stock.value = current?.stock ?? 'unknown';
    const material = materialOf(code.value);
    const photoFolder = material === 'yanki' ? 'yanki/wide' : material;
    preview.src = current?.image ?? '../media/' + photoFolder + '/' + code.value + '.webp';
    preview.alt = nameOf(code.value) + ' ' + code.value;
    const shadeLink = document.getElementById('view-shade');
    if (shadeLink) shadeLink.href = '../ru/fabric/' + materialOf(code.value) + '/?color=' + encodeURIComponent(code.value);
    feedback.textContent = '';
    refresh();
  }
  palette.forEach(shade => code.add(new Option(nameOf(shade.code) + ' ' + shade.code, shade.code)));
  code.addEventListener('change', showSaved);
  cancel.addEventListener('click', showSaved);
  stock.addEventListener('change', refresh);
  files.forEach(input => input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    input.value = '';
    busy = true;
    refresh();
    feedback.textContent = 'Подготовка фотографии…';
    try {
      photo = await preparePhoto(file);
      preview.src = photo;
      feedback.textContent = 'Проверьте кадр и нажмите «Сохранить».';
    } catch {
      feedback.textContent = 'Не удалось прочитать снимок. Попробуйте фото JPEG или PNG.';
    } finally {
      busy = false;
      refresh();
    }
  }));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || save.disabled) return;
    busy = true;
    refresh();
    feedback.textContent = 'Сохранение…';
    try {
      const values = { code: code.value, stock: stock.value };
      if (photo) values.image = photo.split(',')[1];
      shades[code.value] = await store.saveShade(values);
      showSaved();
      feedback.textContent = nameOf(code.value) + ' ' + code.value + ' сохранён.';
    } catch {
      feedback.textContent = 'Сохранение не удалось. Проверьте соединение и повторите.';
    } finally {
      busy = false;
      refresh();
    }
  });
  showSaved();
  form.hidden = false;
}

function renderRequest(request) {
  const card = document.createElement('article');
  card.className = 'request';
  const title = document.createElement('strong');
  title.textContent = request.choice
    ? `Диван · ${request.name}`
    : `${request.code.startsWith('V') ? 'Велюр' : 'Alba'} ${request.code} · ${request.name}`;
  const time = document.createElement('time');
  const date = new Date(request.created_at.replace(' ', 'T') + 'Z');
  time.dateTime = date.toISOString();
  time.textContent = date.toLocaleString('ru');
  const text = document.createElement('p');
  text.textContent = request.contact;
  card.append(title, time, text);
  if (request.note) {
    const note = document.createElement('p');
    note.textContent = request.note;
    card.append(note);
  }
  if (request.choice) {
    const list = document.createElement('p');
    list.textContent = request.choice.map(([part, fabric]) => `${part}: ${fabric}`).join(' · ');
    const open = document.createElement('a');
    open.href = request.link;
    open.target = '_blank';
    open.textContent = 'Открыть конфигурацию ↗';
    card.append(list, open);
  }
  requestList.append(card);
}

try {
  const data = await store.loadPanel();
  startEditor(data);
  data.requests.forEach(renderRequest);
  if (!data.requests.length) requestList.textContent = 'Запросов пока нет.';
} catch {
  loadStatus.textContent = 'Не удалось загрузить данные панели.';
}
