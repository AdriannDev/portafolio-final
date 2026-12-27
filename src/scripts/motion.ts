import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

/*
 * Decorative scenes loop only while they are visible and motion is running.
 * portfolio.ts owns that state (pause button, reduced motion, hidden tab) in
 * <html data-motion-state>. Every scene is complete in the HTML, so nothing
 * here is needed to read the page.
 */
const root = document.documentElement;
const running = () => root.dataset.motionState === 'running';
const all = <T extends Element = SVGElement>(scope: Element, selector: string) => [...scope.querySelectorAll<T>(selector)];

type Scene = (element: HTMLElement) => gsap.core.Timeline | undefined;

const scenes: Record<string, Scene> = {
  portrait(element) {
    const timeline = gsap.timeline();
    timeline.fromTo(all(element, '[data-drift]'), { x: -100 }, { x: 0, duration: 16, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0);
    all<HTMLElement>(element, '[data-float]').forEach((mark, index) => {
      timeline.to(mark, { y: index % 2 ? 14 : -16, x: index % 3 ? -8 : 10, rotation: index % 2 ? -9 : 8, duration: 3.4 + index * 0.55, ease: 'sine.inOut', repeat: -1, yoyo: true }, 0);
    });
    return timeline;
  },
  ship(element) {
    const lane = element.parentElement!;
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 5, delay: 1.5 });
    timeline.set(element, { autoAlpha: 1, rotation: 90 });
    timeline.fromTo(element, { x: 0 }, { x: () => -lane.clientWidth - 80, duration: 0 }, 0);
    timeline.to(element, { x: 60, duration: 7, ease: 'power1.in' }, 0.01);
    timeline.to(element, { y: -9, duration: 0.9, repeat: 7, yoyo: true, ease: 'sine.inOut' }, 0.01);
    timeline.to(all(element, '[data-flame]'), { scaleY: 1.35, transformOrigin: '50% 0%', duration: 0.12, repeat: 57, yoyo: true }, 0.01);
    return timeline;
  },
  photo(element) {
    const images = all<HTMLImageElement>(element, 'img');
    const timeline = gsap.timeline({ repeat: -1 });
    if (images.length < 2) return undefined;
    const [first, second] = images;
    // The printed photograph pans slowly, then dissolves into the second capture.
    timeline.fromTo(first, { scale: 1, yPercent: 0 }, { scale: 1.07, yPercent: -2, duration: 6.5, ease: 'none' }, 0);
    timeline.fromTo(second, { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, duration: 1.4, ease: 'power2.inOut' }, 5);
    timeline.to(second, { scale: 1, duration: 6.5, ease: 'none' }, 5);
    timeline.set(first, { scale: 1, yPercent: 0 }, 7);
    timeline.to(second, { autoAlpha: 0, duration: 1.4, ease: 'power2.inOut' }, 10.6);
    return timeline;
  },
  astro(element) {
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2.4 });
    // The page arrives already built; only the island lights up afterwards.
    timeline.fromTo(all(element, '[data-ship]'), { y: 74 }, { y: 0, duration: 1.5, ease: 'power3.out' }, 0);
    timeline.fromTo(all(element, '[data-block]'), { opacity: 0.12 }, { opacity: 1, duration: 0.25 }, 0.5);
    timeline.fromTo(all(element, '[data-island]'), { opacity: 0.12 }, { opacity: 1, duration: 0.18, repeat: 4, yoyo: true }, 1.5);
    timeline.to(all(element, '[data-ship]'), { y: -7, duration: 1.1, repeat: 3, yoyo: true, ease: 'sine.inOut' }, 1.5);
    timeline.fromTo(all(element, '[data-flame]'), { scaleY: 1 }, { scaleY: 1.4, transformOrigin: '50% 0%', duration: 0.13, repeat: 45, yoyo: true }, 0);
    timeline.fromTo(all(element, '[data-stars] path'), { y: -8, opacity: 0.35 }, { y: 16, opacity: 1, duration: 5.8, stagger: 0.05, ease: 'none' }, 0);
    timeline.to(all(element, '[data-ship]'), { y: -150, duration: 0.8, ease: 'power3.in' }, 6);
    return timeline;
  },
  next(element) {
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 1.6 });
    // A route changes and the server streams the new page row by row.
    timeline.fromTo(all(element, '[data-page-front]'), { x: 46, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0);
    timeline.fromTo(all(element, '[data-stream]'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0% 50%', duration: 0.5, stagger: 0.38, ease: 'power2.out' }, 0.6);
    timeline.fromTo(all(element, '[data-coin]'), { rotation: 0 }, { rotation: 360, transformOrigin: '50% 50%', duration: 1.3, ease: 'power3.inOut' }, 0);
    timeline.fromTo(all(element, '[data-page-back]'), { x: -14 }, { x: 0, duration: 0.7, ease: 'power3.out' }, 0);
    timeline.to(all(element, '[data-page-front]'), { x: -40, opacity: 0, duration: 0.5, ease: 'power2.in' }, 4.6);
    return timeline;
  },
  nest(element) {
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
    const packet = all(element, '[data-packet]');
    const layers = all(element, '[data-layer] > rect');
    // A request visits the controller, the service and the module, then returns.
    timeline.set(packet, { x: -132, opacity: 1 });
    [-81, 1, 83].forEach((x, index) => {
      timeline.to(packet, { x, duration: 0.6, ease: 'power2.inOut' }, 0.1 + index * 0.95);
      timeline.to(packet, { y: 14, duration: 0.16, repeat: 1, yoyo: true }, 0.72 + index * 0.95);
      timeline.to(layers[index], { fill: '#f0cdbd', duration: 0.2, repeat: 1, yoyo: true, repeatDelay: 0.35 }, 0.76 + index * 0.95);
    });
    timeline.to(packet, { x: -132, duration: 1.3, ease: 'power2.inOut' }, 3.3);
    timeline.to(packet, { opacity: 0, duration: 0.2 }, 4.5);
    timeline.to(all(element, '[data-cat]'), { rotation: -7, transformOrigin: '70% 90%', duration: 0.5, repeat: 3, yoyo: true, repeatDelay: 0.5, ease: 'sine.inOut' }, 0.5);
    return timeline;
  },
  postgres(element) {
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2.6 });
    // Tables land one by one and the relations are drawn between them.
    timeline.fromTo(all(element, '[data-table]'), { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.32, ease: 'power3.out' }, 0);
    timeline.fromTo(all(element, '[data-relation]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, ease: 'power2.inOut' }, 1.2);
    timeline.to(all(element, '[data-elephant]'), { rotation: 5, transformOrigin: '50% 100%', duration: 0.8, repeat: 5, yoyo: true, ease: 'sine.inOut' }, 0);
    return timeline;
  },
  process(element) {
    const timeline = gsap.timeline();
    all<HTMLElement>(element, '[data-stage]').forEach((stage, index) => {
      timeline.fromTo(all(stage, '[data-draw]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, ease: 'power2.inOut' }, index * 0.28);
    });
    return timeline.addLabel('complete');
  },
  map(element) {
    const map = all(element, ':scope > svg').find(svg => getComputedStyle(svg).display !== 'none');
    if (!map) return undefined;
    const edges = all<SVGPathElement>(map, '[data-edge]');
    const timeline = gsap.timeline();
    timeline.fromTo(edges, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.8, stagger: 0.12, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset' }, 0);
    timeline.addLabel('complete');
    // One pulse per connection shows what travels, in its real direction.
    edges.forEach((edge, index) => {
      const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pulse.setAttribute('r', '5');
      pulse.setAttribute('class', 'architecture-map__pulse');
      edge.parentElement!.parentElement!.append(pulse);
      const twoWay = edge.hasAttribute('data-two-way');
      timeline.set(pulse, { opacity: 0 }, 0);
      timeline.set(pulse, { opacity: 1 }, 1.2 + index * 0.25);
      timeline.to(pulse, { motionPath: { path: edge, align: edge, alignOrigin: [0.5, 0.5] }, duration: Math.max(1.4, edge.getTotalLength() / 110), ease: 'sine.inOut', repeat: -1, repeatDelay: 0.7, yoyo: twoWay }, 1.2 + index * 0.25);
    });
    return timeline;
  },
};

const active = new Map<HTMLElement, { timeline?: gsap.core.Timeline; visible: boolean }>();

function sync(element: HTMLElement) {
  const entry = active.get(element);
  if (!entry) return;
  const play = entry.visible && running();
  if (play && !entry.timeline) entry.timeline = scenes[element.dataset.scene ?? '']?.(element);
  else if (play) entry.timeline?.play();
  else if (entry.timeline) {
    // A drawing is never left half made: stopping completes it first.
    const { timeline } = entry;
    if (timeline.time() < (timeline.labels.complete ?? 0)) timeline.seek('complete');
    timeline.pause();
  }
}

const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    const entry = active.get(target as HTMLElement);
    if (entry) { entry.visible = isIntersecting; sync(target as HTMLElement); }
  }
}, { threshold: 0.15 });

document.querySelectorAll<HTMLElement>('[data-scene]').forEach(element => {
  active.set(element, { visible: false });
  observer.observe(element);
});

new MutationObserver(() => {
  // Reduced motion returns every scene to its printed, finished state.
  const reduced = root.dataset.motionState === 'reduced';
  active.forEach((entry, element) => {
    if (reduced && entry.timeline) { entry.timeline.revert(); entry.timeline = undefined; element.querySelectorAll('.architecture-map__pulse').forEach(pulse => pulse.remove()); }
    sync(element);
  });
}).observe(root, { attributes: true, attributeFilter: ['data-motion-state'] });

/* The folded newspaper: the lower half turns down around the crease. */
document.querySelectorAll<HTMLDetailsElement>('[data-fold]').forEach(fold => {
  const summary = fold.querySelector('summary')!;
  const reveal = fold.querySelector<HTMLElement>('[data-reveal]')!;
  const sheet = fold.querySelector<HTMLElement>('[data-sheet]')!;
  const shade = fold.querySelector<HTMLElement>('[data-shade]')!;
  const DEPTH = 1800;
  const pose = { angle: 90 };
  let turn: gsap.core.Tween | undefined;
  let opening = false;

  // The visible height is the projection of the turning half, so the page below moves with the paper.
  const draw = () => {
    const height = sheet.offsetHeight;
    const radians = pose.angle * Math.PI / 180;
    gsap.set(sheet, { rotationX: -pose.angle, transformOrigin: '50% 0%' });
    gsap.set(shade, { opacity: 0.6 * Math.sin(radians) });
    gsap.set(reveal, { height: height * Math.cos(radians) * DEPTH / (DEPTH + height * Math.sin(radians)) });
  };
  const settle = () => { gsap.set([reveal, sheet, shade], { clearProps: 'all' }); turn = undefined; };

  summary.addEventListener('click', event => {
    if (!running()) { turn?.kill(); fold.removeAttribute('data-folding'); settle(); return; }
    event.preventDefault();
    if (turn) opening = !opening;
    else { opening = !fold.open; pose.angle = opening ? 90 : 0; }
    turn?.kill();
    fold.toggleAttribute('data-folding', !opening);
    if (opening) fold.open = true;
    gsap.set(reveal, { overflow: 'hidden', perspective: DEPTH, perspectiveOrigin: '50% 0%' });
    draw();
    turn = gsap.to(pose, {
      angle: opening ? 0 : 90,
      duration: opening ? 1.25 : 0.8,
      ease: opening ? 'power2.out' : 'power2.inOut',
      onUpdate: draw,
      onComplete: () => { if (!opening) fold.open = false; fold.removeAttribute('data-folding'); settle(); },
    });
  });
});

/* Inside pages: tabs that slide like turning a page. Without JavaScript they are read in order. */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(list => {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[data-tab]')];
  const pages = tabs.map(tab => document.getElementById(tab.dataset.tab!)!);
  const stage = pages[0].parentElement!;
  let current = 0;
  list.hidden = false;
  list.setAttribute('role', 'tablist');

  const mark = (index: number) => tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    pages[position].hidden = !selected;
  });

  function show(index: number) {
    if (index === current) return;
    const direction = Math.sign(index - current);
    const before = stage.offsetHeight;
    gsap.killTweensOf([stage, ...pages]);
    gsap.set([stage, ...pages], { clearProps: 'all' });
    current = index;
    mark(index);
    if (!running()) return;
    gsap.fromTo(stage, { height: before }, { height: stage.offsetHeight, duration: 0.5, ease: 'power3.inOut', clearProps: 'height' });
    gsap.fromTo(pages[index], { xPercent: 9 * direction, rotationY: -16 * direction, opacity: 0, transformPerspective: 1600, transformOrigin: direction > 0 ? '0% 50%' : '100% 50%' }, { xPercent: 0, rotationY: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'all' });
  }

  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', tab.dataset.tab!);
    pages[index].setAttribute('role', 'tabpanel');
    pages[index].removeAttribute('aria-label');
    pages[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => show(index));
    tab.addEventListener('keydown', event => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : move ? (index + move + tabs.length) % tabs.length : undefined;
      if (next === undefined) return;
      event.preventDefault();
      show(next);
      tabs[next].focus();
    });
  });
  mark(0);
});
