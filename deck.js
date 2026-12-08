const slides = Array.from(document.querySelectorAll('.slide'));
const slideLinks = Array.from(document.querySelectorAll('.index a'));
const previous = document.querySelector('#prev-slide');
const next = document.querySelector('#next-slide');
const countLabel = document.querySelector('#slide-count');
const progress = document.querySelector('#slide-progress');
const mobileIndex = document.querySelector('.mobile-index');
let currentSlide = 0;

function showSlide() {
  const requested = slides.findIndex(slide => '#' + slide.id === location.hash);
  currentSlide = Math.max(0, requested);
  slides.forEach((slide, index) => {
    slide.hidden = index !== currentSlide;
    if (slide.hidden) slide.querySelectorAll('video').forEach(video => video.pause());
  });
  slideLinks.forEach(link => {
    if (link.hash === '#' + slides[currentSlide].id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  previous.disabled = currentSlide === 0;
  next.disabled = currentSlide === slides.length - 1;
  countLabel.textContent = (currentSlide + 1) + ' / ' + slides.length;
  progress.max = slides.length;
  progress.value = currentSlide + 1;
  document.title = slides[currentSlide].querySelector('h1,h2').textContent + ' · AZK2HAB3';
  if (mobileIndex.open) mobileIndex.open = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function go(delta) {
  const target = slides[currentSlide + delta];
  if (target) location.hash = target.id;
}

previous.addEventListener('click', () => go(-1));
next.addEventListener('click', () => go(1));
window.addEventListener('hashchange', showSlide);
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('button, video, input, textarea, select, [contenteditable]')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    go(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
document.querySelectorAll('video[data-fallback]').forEach(video => {
  video.addEventListener('error', () => {
    if (video.dataset.fallback) {
      video.src = video.dataset.fallback;
      delete video.dataset.fallback;
      video.load();
    }
  });
});

let counter = 0;
function renderCounter() {
  const bits = value => value.toString(2).padStart(4, '0');
  document.querySelector('#count-bits').textContent = bits(counter);
  document.querySelector('#count-decimal').textContent = counter + ' decimal';
  document.querySelector('#sum-bits').textContent = bits((counter + 1) % 16);
}
document.querySelector('#counter-tick').addEventListener('click', () => {
  counter = (counter + 1) % 16;
  renderCounter();
});
document.querySelector('#counter-reset').addEventListener('click', () => {
  counter = 0;
  renderCounter();
});
showSlide();
