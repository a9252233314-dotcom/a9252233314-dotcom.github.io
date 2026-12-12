const database = new Promise((resolve, reject) => {
  const request = indexedDB.open('domenica-alba-demo', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('shades', { keyPath: 'code' });
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

export async function loadPanel() {
  const response = await fetch('./palette.json');
  if (!response.ok) throw new Error('Palette unavailable');
  const palette = await response.json();
  return { palette, shades: await readShades(), requests: readRequests() };
}

export async function readShades() {
  const db = await database;
  const rows = await new Promise((resolve, reject) => {
    const request = db.transaction('shades').objectStore('shades').getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return Object.fromEntries(rows.map(row => [row.code, row]));
}

export async function saveShade({ code, stock, image }) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction('shades', 'readwrite');
    const store = tx.objectStore('shades');
    const previous = store.get(code);
    let saved;
    previous.onsuccess = () => {
      saved = { ...previous.result, code, stock };
      if (image) saved.image = 'data:image/jpeg;base64,' + image;
      store.put(saved);
    };
    tx.oncomplete = () => resolve(saved);
    tx.onabort = () => reject(tx.error);
  });
}
/** Requests sent from the configurator in demo mode: kept in this browser only. */
export function readRequests() {
  try { return JSON.parse(localStorage.getItem('domenica-requests') || '[]'); } catch { return []; }
}
