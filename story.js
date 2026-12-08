const story = document.getElementById('photo-story');
const chapters = [...story.querySelectorAll('.story-chapter')];
const frames = [...story.querySelectorAll('.story-stage img')];
const counter = document.getElementById('story-counter');
const desktop = matchMedia('(min-width: 49rem) and (min-height: 36rem)');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let ticking = false;
let current = -1;

function refreshStory() {
  ticking = false;
  if (!desktop.matches || !motion.matches) return;
  const activationLine = window.innerHeight * 0.57;
  const next = Math.max(0, chapters.findLastIndex((chapter) => chapter.getBoundingClientRect().top <= activationLine));
  if (next === current) return;
  current = next;
  frames.forEach((frame, index) => frame.classList.toggle('is-current', index === next));
  chapters.forEach((chapter, index) => chapter.classList.toggle('is-current', index === next));
  counter.textContent = `${String(next + 1).padStart(2, '0')} / ${String(frames.length).padStart(2, '0')}`;
}

function queueRefresh() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(refreshStory);
}

function syncMode() {
  const enabled = desktop.matches && motion.matches;
  story.classList.toggle('story-enhanced', enabled);
  if (enabled) {
    refreshStory();
    window.addEventListener('scroll', queueRefresh, { passive: true });
    window.addEventListener('resize', queueRefresh);
  } else {
    window.removeEventListener('scroll', queueRefresh);
    window.removeEventListener('resize', queueRefresh);
  }
}

desktop.addEventListener('change', syncMode);
motion.addEventListener('change', syncMode);
syncMode();
