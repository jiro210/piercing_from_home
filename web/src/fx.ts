// Hiệu ứng: cuộn, di chuột, thêm giỏ, đăng nhập, nhàn rỗi
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let x = innerWidth / 2;
let y = innerHeight / 2;
let idle = 0;

function toast(text: string) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function wake() {
  document.body.classList.remove('idle');
  clearTimeout(idle);
  idle = window.setTimeout(() => { document.body.classList.add('idle'); toast('Cần tư vấn? Nhắn tin cho tiệm nhé ✨'); }, 30000);
}

addEventListener('pointerdown', (e) => { x = e.clientX; y = e.clientY; wake(); }, true);
['keydown', 'scroll'].forEach((n) => addEventListener(n, wake, { passive: true }));
addEventListener('pointermove', (e) => {
  const card = (e.target as Element).closest?.('article, li.rounded-3xl') as HTMLElement | null;
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

addEventListener('pfh:login', () => toast('Đăng nhập thành công 🎉'));
addEventListener('pfh:cart', (e) => {
  toast(`Đã thêm vào giỏ: ${(e as CustomEvent<string>).detail}`);
  const cart = document.querySelector('[data-cart]');
  if (!cart || calm) return;
  const to = cart.getBoundingClientRect();
  const dot = document.createElement('i');
  dot.className = 'fly';
  document.body.appendChild(dot);
  dot.animate([{ transform: `translate(${x}px, ${y}px) scale(1.6)` }, { transform: `translate(${(x + to.x) / 2}px, ${Math.min(y, to.y) - 90}px) scale(1.2)` }, { transform: `translate(${to.x + to.width / 2}px, ${to.y + 10}px) scale(.4)` }], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => {
    dot.remove();
    cart.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 300 });
  };
});

if (!calm && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver((list) => list.forEach((i) => { if (i.isIntersecting) { i.target.classList.add('in'); seen.unobserve(i.target); } }), { rootMargin: '0px 0px -40px' });
  const scan = () => document.querySelectorAll('main article:not(.reveal), main li.rounded-3xl:not(.reveal)').forEach((el) => { el.classList.add('reveal'); seen.observe(el); });
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
}
wake();

const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'progress' }));
const up = document.body.appendChild(Object.assign(document.createElement('button'), { className: 'up', textContent: '↑', type: 'button', ariaLabel: 'Lên đầu trang' }));
up.onclick = () => scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
addEventListener('scroll', () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; up.classList.toggle('show', scrollY > 500); }, { passive: true });

// vòng sóng tại điểm bấm
addEventListener('pointerdown', (e) => {
  if (calm || !(e.target as Element).closest('button, a, summary')) return;
  const r = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'ripple' }));
  r.style.left = e.clientX + 'px';
  r.style.top = e.clientY + 'px';
  setTimeout(() => r.remove(), 600);
});
addEventListener('pfh:cart', () => document.querySelector('[data-cart]')?.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-9deg) scale(1.12)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], { duration: 500, delay: 650, easing: 'cubic-bezier(.34,1.56,.64,1)' }));
