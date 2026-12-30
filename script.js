const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

// Menu sur téléphone
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});

// Apparition au défilement
const reveal = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('show');
      reveal.unobserve(e.target);
    }
  });
});
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

// Lien actif dans le menu
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    nav.querySelectorAll('a').forEach(a =>
      a.classList.toggle('active', a.hash === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(s => spy.observe(s));

// Terminal tapé lettre par lettre
const term = document.getElementById('term');
const texte = term.textContent;
if (!calme) {
  let i = 0;
  term.textContent = '';
  const timer = setInterval(() => {
    term.textContent = texte.slice(0, ++i);
    if (i >= texte.length) clearInterval(timer);
  }, 25);
}

// Copier l'e-mail
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('e.bouhsine0@gmail.com');
    copy.textContent = 'Adresse copiée';
  } catch {
    copy.textContent = 'Copie impossible';
  }
});
