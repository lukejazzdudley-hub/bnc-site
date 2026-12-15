const film = document.querySelector('#free-studio video');
const group = document.querySelector('.session-chapters [role=group]');
const steps = [...group.querySelectorAll('[data-start]')];

function markChapter() {
  const active = steps.findLast(step => Number(step.dataset.start) <= film.currentTime);
  for (const step of steps) {
    if (step === active) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  }
}

for (const step of steps) {
  step.addEventListener('click', () => {
    film.currentTime = Number(step.dataset.start);
    markChapter();
    film.scrollIntoView({ block: 'nearest' });
    film.play().catch(() => {
      // Browsers can require a direct interaction with the native controls.
      if (film.error) group.hidden = true;
      else film.focus({ preventScroll: true });
    });
  });
}
film.addEventListener('timeupdate', markChapter);
film.addEventListener('error', () => { group.hidden = true; });
group.hidden = false;
