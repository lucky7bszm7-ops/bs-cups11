// ── Animated seats counter
let seats = 6;
function updateSeats() {
  const pct = (seats / 10) * 100;
  document.getElementById('seats-fill').style.width = (100 - pct) + '%';
  document.getElementById('seats-left').textContent = seats + ' / 10';
}
updateSeats();

// Simulate a seat being taken occasionally
setInterval(() => {
  if (seats > 1 && Math.random() > 0.7) {
    seats--;
    updateSeats();
  }
}, 8000);

// ── FAQ accordion
function toggleFaq(el) {
  const a = el.nextElementSibling;
  const isOpen = a.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(x => x.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(x => x.classList.remove('open'));
  if (!isOpen) { a.classList.add('open'); el.classList.add('open'); }
}

// ── Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── Counter animation
function animateCount(el, target, suffix = '') {
  let n = 0;
  const step = Math.ceil(target / 40);
  const t = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n + suffix;
    if (n >= target) clearInterval(t);
  }, 40);
}
setTimeout(() => {
  animateCount(document.getElementById('cnt-players'), 35, '+');
  animateCount(document.getElementById('cnt-tours'), 12, '+');
}, 600);

// ── Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
