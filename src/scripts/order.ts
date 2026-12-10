// Nút đặt hàng: sao chép mã sản phẩm rồi mở kênh nhắn tin.
const toast = (msg: string) => {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
};

document.addEventListener('click', async (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-order]');
  if (!a) return;
  const msg = a.dataset.msg;
  if (!msg) return;
  e.preventDefault();
  try {
    await navigator.clipboard.writeText(msg);
    toast('Đã sao chép mã sản phẩm, dán vào tin nhắn nhé ♡');
  } catch {
    toast(msg);
  }
  setTimeout(() => window.open(a.href, '_blank', 'noopener'), 500);
});
