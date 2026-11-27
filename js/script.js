// SETTINGS - edit these
const EMAIL = 'info@akrealitycore.com';
const SOCIAL = { fb: '', in: '', yt: '', ig: '' };  // paste full page links
const VIDEO_URL = '';  // YouTube embed link, e.g. https://www.youtube.com/embed/VIDEO_ID

const $$ = s => document.querySelectorAll(s);

// Mobile menu
const menuBtn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', nav.classList.toggle('open')));

// Social icons stay hidden until a link is added
$$('[data-social]').forEach(a => {
  const url = SOCIAL[a.dataset.social];
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else a.hidden = true;
});
$$('[data-video]').forEach(b => {
  b.addEventListener('click', () => {
    if (!VIDEO_URL) { alert('Video coming soon.'); return; }
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = '<button aria-label="Close video">&times;</button><iframe title="Video" allow="autoplay; fullscreen"></iframe>';
    m.querySelector('iframe').src = VIDEO_URL;
    m.querySelector('button').onclick = () => m.remove();
    document.body.appendChild(m);
  });
});

// "Grow Together" image: hide if the file is not there
const art = document.querySelector('img.script');
if (art) {
  const hide = () => { art.hidden = true; };
  art.addEventListener('error', hide);
  if (art.complete && !art.naturalWidth) hide();
}

// Home slider
const slides = $$('.slide');
if (slides.length) {
  let i = 0, timer;
  const show = n => {
    slides[i].classList.remove('active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('active');
  };
  const play = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
  document.querySelector('.prev').onclick = () => { show(i - 1); play(); };
  document.querySelector('.next').onclick = () => { show(i + 1); play(); };
  play();
}

// Contact form: opens the visitor's email app
const form = document.getElementById('quote-form');
if (form) {
  const wanted = new URLSearchParams(location.search).get('service');
  if ([...form.service.options].some(o => o.value === wanted)) form.service.value = wanted;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = ['name', 'phone', 'email', 'service', 'message'].map(k => k + ': ' + d.get(k)).join('\n');
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Enquiry - ' + d.get('service')) + '&body=' + encodeURIComponent(body);
    document.getElementById('form-status').textContent = 'Your email app should open. Press Send there to complete the enquiry.';
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

// Same-page scrolling: pick the service and highlight the current menu item
$$('[data-service]').forEach(a => a.addEventListener('click', () => { form.service.value = a.dataset.service; }));

const links = $$('#nav .nav-link'), contactBox = document.getElementById('contact');
const mark = () => {
  const header = document.querySelector('.header').offsetHeight;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 5;
  const onContact = atEnd || contactBox.getBoundingClientRect().top <= header + 80;
  links.forEach(a => a.classList.toggle('current', a.getAttribute('href') === (onContact ? '#contact' : '#home')));
};
addEventListener('scroll', mark, { passive: true });
mark();

// Close the mobile menu after a tap
links.forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));
