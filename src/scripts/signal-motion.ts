/* Signal Poster motion. Three things need a script:
     [data-sun]     hero suns sink as the page scrolls past them
     [data-count]   numbers count up once, when fully in view
     [data-travel]  one disc moves between the rows of a list

   All start from the finished page, so without JavaScript everything simply
   stands. With prefers-reduced-motion the suns and numbers stand too, and the
   travelling disc changes row without gliding. Hero entrances and hover
   states are CSS, in global.css. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* The page's one scroll-linked moment: a hero sun sinks as its section leaves
   the screen. The wrapper moves, never the sun itself, because the sun carries
   its own entrance animation and, on inner pages, a CSS translate that GSAP
   would overwrite. data-sun is how far it sinks, in sun heights. */
function setSuns(root: ParentNode) {
  root.querySelectorAll<HTMLElement>('[data-sun]').forEach((wrap) => {
    const sun = wrap.firstElementChild as HTMLElement | null;
    const section = wrap.closest('section');
    if (!sun || !section) return;
    const depth = Number(wrap.dataset.sun) || 0.5;
    gsap.fromTo(wrap, { y: 0 }, {
      y: () => sun.offsetHeight * depth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'clamp(bottom bottom)',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
}

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  if (!Number.isFinite(end)) return;
  const final = el.textContent ?? '';
  const decimals = Number(el.dataset.decimals ?? 0);
  const show = (v: number) =>
    (el.dataset.prefix ?? '') +
    v.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
    (el.dataset.suffix ?? '');
  // Hold the final width so the line never shifts while digits change.
  if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
  el.style.fontVariantNumeric = 'tabular-nums';
  el.style.minWidth = `${el.offsetWidth}px`;
  const n = { v: 0 };
  gsap.fromTo(n, { v: 0 }, {
    v: end,
    duration: 1,
    ease: 'power2.out',
    immediateRender: false,
    scrollTrigger: { trigger: el, start: 'bottom bottom', once: true },
    onUpdate: () => void (el.textContent = show(n.v)),
    onComplete: () => void (el.textContent = final),
    onInterrupt: () => void (el.textContent = final),
  });
}

/* One disc for a whole list. It goes to the row that is pointed at or has
   keyboard focus, and stays on the last one. Without a mouse it steps to the
   row crossing the middle of the screen. This only picks the row; the glide
   is a CSS transition on .travel-disc, so it can change course midway. */
function setTravel(list: HTMLElement) {
  const disc = list.querySelector<HTMLElement>('.travel-disc');
  const stops = [...list.querySelectorAll<HTMLElement>('[data-travel-stop]')];
  if (!disc || stops.length < 2) return;
  const rows = stops.map((stop) => stop.closest('li') as HTMLElement);
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  let at = 0;
  let hovered = -1;
  let focused = -1;

  const place = () => {
    const y = stops[at].getBoundingClientRect().top - stops[0].getBoundingClientRect().top;
    disc.style.setProperty('--travel', `${y}px`);
  };
  const update = () => {
    const target = hovered >= 0 ? hovered : focused;
    if (target >= 0) at = target;
    disc.toggleAttribute('data-engaged', target >= 0);
    place();
  };

  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      hovered = i;
      update();
    });
    row.addEventListener('pointerleave', () => {
      if (hovered !== i) return;
      hovered = -1;
      update();
    });
    row.addEventListener('focusin', (e) => {
      if (!(e.target as HTMLElement).matches(':focus-visible')) return;
      focused = i;
      update();
    });
    row.addEventListener('focusout', () => {
      if (focused !== i) return;
      focused = -1;
      update();
    });
  });

  const middle = new IntersectionObserver((entries) => {
    if (mouse.matches) return;
    const entry = entries.find((e) => e.isIntersecting);
    if (!entry) return;
    at = rows.indexOf(entry.target as HTMLElement);
    update();
  }, { rootMargin: '-50% 0px -50% 0px' });
  rows.forEach((row) => middle.observe(row));

  // Row heights change with the window, so follow them without a glide.
  new ResizeObserver(() => {
    disc.setAttribute('data-still', '');
    place();
    void disc.offsetWidth;
    disc.removeAttribute('data-still');
  }).observe(list);
}

function init() {
  document.querySelectorAll<HTMLElement>('[data-travel]').forEach(setTravel);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    setSuns(document);
    // .count belongs to the Keelson concept page, which runs its own.
    document.querySelectorAll<HTMLElement>('[data-count]:not(.count)').forEach(countUp);
  });

  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState === 'complete') requestAnimationFrame(refresh);
  else addEventListener('load', refresh, { once: true });
  document.fonts?.ready.then(refresh);
}

init();
