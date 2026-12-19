// Sổ đơn: lưu món khách chọn trong trình duyệt (localStorage), không gửi dữ liệu đi đâu.
// Khi chốt đơn: soạn sẵn tin nhắn, sao chép, mở Instagram/Zalo.
type Item = { key: string; id: string; name: string; variant: string; price: number; qty: number; url: string; image: string };
const KEY = 'hihe-so-don-v1';
const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';

const load = (): Item[] => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((i) => i && typeof i.key === 'string' && Number.isFinite(i.qty)).slice(0, 50) : [];
  } catch { return []; }
};
const save = (items: Item[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  render();
};

const toast = (msg: string) => {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout((t as any)._h);
  (t as any)._h = setTimeout(() => t.classList.remove('show'), 2600);
};

export const message = (items: Item[]) => {
  if (!items.length) return 'Chào hihe, mình cần tư vấn ạ';
  const lines = items.map((i, n) => `${n + 1}. ${i.name}${i.variant ? ` – ${i.variant}` : ''} × ${i.qty}${i.price ? ` – ${vnd(i.price * i.qty)}` : ''}`);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return `Chào hihe, mình muốn đặt:\n${lines.join('\n')}\nTạm tính: ${vnd(total)} (chưa gồm phí ship)`;
};

const el = (tag: string, cls?: string, text?: string) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

function render() {
  const items = load();
  const count = items.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((e) => {
    e.textContent = String(count);
    e.hidden = count === 0 && e.dataset.count === 'hide-empty';
  });
  const list = document.getElementById('book-list');
  if (!list) return;
  list.replaceChildren();
  const empty = document.getElementById('book-empty');
  const summary = document.getElementById('book-summary');
  if (empty) empty.hidden = items.length > 0;
  if (summary) summary.hidden = items.length === 0;
  for (const i of items) {
    const row = el('li', 'book-row');
    const img = el('img') as HTMLImageElement;
    img.src = i.image; img.alt = ''; img.width = 72; img.height = 90;
    const info = el('div', 'book-info');
    const a = el('a', 'book-name', i.name) as HTMLAnchorElement;
    a.href = i.url;
    info.append(a, el('span', 'book-variant', i.variant), el('span', 'book-price', i.price ? vnd(i.price) : 'Báo giá'));
    const qty = el('div', 'book-qty');
    const minus = el('button', 'qbtn', '−'); minus.setAttribute('aria-label', 'Bớt 1');
    const plus = el('button', 'qbtn', '+'); plus.setAttribute('aria-label', 'Thêm 1');
    const n = el('span', 'qn', String(i.qty));
    minus.addEventListener('click', () => update(i.key, -1));
    plus.addEventListener('click', () => update(i.key, 1));
    qty.append(minus, n, plus);
    const rm = el('button', 'book-rm', 'Xoá'); rm.addEventListener('click', () => update(i.key, -999));
    row.append(img, info, qty, rm);
    list.append(row);
  }
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const t = document.getElementById('book-total');
  if (t) t.textContent = vnd(total);
  const pre = document.getElementById('book-message');
  if (pre) pre.textContent = message(items);
}

function update(key: string, delta: number) {
  const items = load();
  const i = items.find((x) => x.key === key);
  if (!i) return;
  i.qty = Math.min(99, i.qty + delta);
  save(items.filter((x) => x.qty > 0));
}

document.addEventListener('click', async (e) => {
  const target = e.target as HTMLElement;
  const add = target.closest<HTMLButtonElement>('button[data-add]');
  if (add) {
    const d = add.dataset;
    const items = load();
    const key = `${d.id}|${d.variant || ''}`;
    const found = items.find((x) => x.key === key);
    if (found) found.qty = Math.min(99, found.qty + 1);
    else items.push({ key, id: d.id!, name: d.name!, variant: d.variant || '', price: Number(d.price) || 0, qty: 1, url: d.url || '/', image: d.image || '' });
    save(items);
    add.classList.add('added');
    setTimeout(() => add.classList.remove('added'), 900);
    toast('Đã thêm vào sổ đơn ♡');
    return;
  }
  const send = target.closest<HTMLAnchorElement>('a[data-order]');
  if (!send) return;
  e.preventDefault();
  const msg = send.dataset.msg || message(load());
  try {
    await navigator.clipboard.writeText(msg);
    toast('Đã sao chép đơn, dán vào tin nhắn nhé ♡');
  } catch {
    toast('Hãy sao chép nội dung đơn trên trang rồi gửi cho hihe');
  }
  setTimeout(() => window.open(send.href, '_blank', 'noopener'), 500);
});

window.addEventListener('storage', (e) => { if (e.key === KEY) render(); });
render();
