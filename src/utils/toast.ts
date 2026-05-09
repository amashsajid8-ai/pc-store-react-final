// Simple toast utility — matches original jsFunctions.js approach
export function showToast(msg: string) {
  let toast = document.getElementById('cm-toast') as HTMLDivElement | null;
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cm-toast';
    toast.style.cssText = `
      position:fixed; bottom:28px; right:28px; z-index:9999;
      background:var(--brand-accent-color); color:#fff;
      padding:13px 22px; border-radius:8px;
      font-family:'Inter',sans-serif; font-size:0.9rem; font-weight:600;
      box-shadow:0 6px 20px rgba(0,0,0,0.2);
      transition:opacity 0.4s ease; opacity:0;`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  const t = toast as HTMLDivElement & { _timer?: ReturnType<typeof setTimeout> };
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { toast!.style.opacity = '0'; }, 2600);
}
