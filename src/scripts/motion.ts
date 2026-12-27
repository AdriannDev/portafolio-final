import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

/*
 * Decorative scenes loop only while they are visible and motion is running.
 * portfolio.ts owns that state (reduced motion, hidden tab) in
 * <html data-motion-state>. Every scene is complete in the HTML, so nothing
 * here is needed to read the page.
 */
const root = document.documentElement;
const running = () => root.dataset.motionState === 'running';
const all = <T extends Element = SVGElement>(scope: Element, selector: string) => [...scope.querySelectorAll<T>(selector)];

type Scene = (element: HTMLElement) => gsap.core.Timeline | undefined;

const scenes: Record<string, Scene> = {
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
  tree(element) {
    const timeline = gsap.timeline();
    // The piece is assembled from the page inwards.
    timeline.from(all(element, '[data-branch]'), { opacity: 0, x: -18, duration: 0.45, stagger: 0.07, ease: 'power3.out', clearProps: 'all' }, 0);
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

/* Project details: the link opens the dialog; without JavaScript it goes to the project page. */
document.querySelectorAll<HTMLAnchorElement>('[data-dialog]').forEach(link => {
  const dialog = document.getElementById(link.dataset.dialog!) as HTMLDialogElement;
  const sheet = dialog.querySelector<HTMLElement>('[data-sheet]')!;
  const shade = dialog.querySelector<HTMLElement>('[data-shade]')!;
  let turn: gsap.core.Timeline | undefined;
  link.setAttribute('aria-haspopup', 'dialog');

  // The sheet unfolds from its upper crease and folds back the same way.
  function unfold() {
    turn?.kill();
    gsap.set([sheet, shade], { clearProps: 'all' });
    if (!running()) return;
    turn = gsap.timeline()
      .fromTo(sheet, { rotationX: -78, y: -30, transformPerspective: 1700, transformOrigin: '50% 0%' }, { rotationX: 0, y: 0, duration: 0.85, ease: 'power3.out', clearProps: 'all' }, 0)
      .fromTo(shade, { opacity: 0.55 }, { opacity: 0, duration: 0.85, ease: 'power2.out', clearProps: 'all' }, 0);
  }
  function close() {
    if (dialog.hasAttribute('data-closing')) return;
    turn?.kill();
    if (!running()) { dialog.close(); return; }
    dialog.setAttribute('data-closing', '');
    turn = gsap.timeline({ onComplete: () => dialog.close() })
      .to(sheet, { rotationX: -70, y: -20, opacity: 0, transformPerspective: 1700, transformOrigin: '50% 0%', duration: 0.38, ease: 'power2.in' }, 0)
      .to(shade, { opacity: 0.5, duration: 0.38, ease: 'power2.in' }, 0);
  }

  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // CSS fills the gap of the scrollbar while the dialog is open, so the page never moves.
    root.style.setProperty('--scrollbar', `${innerWidth - root.clientWidth}px`);
    dialog.showModal();
    dialog.querySelector('[data-pages]')!.scrollTop = 0;
    unfold();
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('close', () => { turn?.kill(); dialog.removeAttribute('data-closing'); gsap.set([sheet, shade], { clearProps: 'all' }); });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || (event.target as Element).closest('[data-close]')) close();
  });
});

/*
 * The corner of a project sheet turns over like paper. The sheet rolls around an
 * invisible cylinder: each point is placed by its distance to the line where the
 * paper leaves the table, so the roll, the back of the page and its edges agree.
 */
const corner = 170;
const direction = { x: 0.62, y: 0.785 };

function turnCorner(drawing: SVGSVGElement, depth: number) {
  drawing.style.visibility = depth > 0.5 ? 'visible' : 'hidden';
  if (depth <= 0.5) return;
  const radius = Math.min(depth * 0.19, 15);
  const quarter = (Math.PI * radius) / 2;
  const roll = (distance: number) => distance < 2 * quarter ? radius * Math.sin(distance / radius) : 2 * quarter - distance;
  const place = (side: 'right' | 'bottom', distance: number) => {
    const along = (depth - distance) / (side === 'right' ? direction.y : direction.x);
    const moved = roll(distance) - distance;
    const x = corner - (side === 'bottom' ? along : 0) + direction.x * moved;
    const y = corner - (side === 'right' ? along : 0) + direction.y * moved;
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  };
  const edge = (side: 'right' | 'bottom', from: number, to: number) => Array.from({ length: 15 }, (_, step) => place(side, from + ((to - from) * step) / 14));
  const draw = (name: string, path: string) => drawing.querySelector(`[data-fold="${name}"]`)!.setAttribute('d', path);
  const [right, bottom] = [corner - depth / direction.y, corner - depth / direction.x];
  const back = `M${[...edge('right', quarter, depth), ...edge('bottom', depth, quarter)].join('L')}Z`;
  draw('table', `M${corner} ${right}V${corner}H${bottom}Z`);
  draw('lift', `M${[...edge('right', 0, quarter), ...edge('bottom', quarter, 0)].join('L')}Z`);
  draw('edges', `M${edge('right', 0, quarter).join('L')}M${edge('bottom', 0, quarter).join('L')}`);
  draw('shadow', back);
  draw('back', back);
  // Both shades run across the roll, from the table to the tip of the page.
  const across = (name: string, from: number, to: number) => {
    const shade = drawing.querySelector(`[data-shade="${name}"]`)!;
    const origin = { x: corner - direction.x * depth, y: corner - direction.y * depth };
    shade.setAttribute('x1', String(origin.x + direction.x * from)); shade.setAttribute('y1', String(origin.y + direction.y * from));
    shade.setAttribute('x2', String(origin.x + direction.x * to)); shade.setAttribute('y2', String(origin.y + direction.y * to));
  };
  across('lift', 0, radius);
  across('back', radius, 2 * quarter - depth);
  across('table', radius, depth);
}

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('.paper').forEach(paper => {
    const drawing = paper.querySelector<SVGSVGElement>('.paper__corner')!;
    const open = paper.querySelector<HTMLElement>('.paper__open');
    const page = { depth: 0 };
    const turn = (depth: number) => {
      if (!running()) depth = 0;
      gsap.to(page, { depth, duration: depth ? 0.75 : 0.5, ease: depth ? 'power3.out' : 'power2.inOut', overwrite: true, onUpdate: () => turnCorner(drawing, page.depth) });
    };
    paper.addEventListener('pointerenter', () => turn(52));
    paper.addEventListener('pointerleave', () => turn(0));
    open?.addEventListener('pointerenter', () => turn(84));
    open?.addEventListener('pointerleave', () => turn(52));
    open?.addEventListener('focus', () => { if (open.matches(':focus-visible')) turn(84); });
    open?.addEventListener('blur', () => turn(paper.matches(':hover') ? 52 : 0));
  });
}

/* Folder maps: pointing at a folder leaves only its own connections in ink. */
document.querySelectorAll<HTMLElement>('[data-focus-map]').forEach(map => {
  const clear = () => map.querySelectorAll('[data-focused], [data-lit]').forEach(item => { item.removeAttribute('data-focused'); item.removeAttribute('data-lit'); });
  map.addEventListener('pointerover', event => {
    const node = (event.target as Element).closest<SVGGElement>('[data-node]');
    clear();
    if (!node) return;
    const drawing = node.ownerSVGElement!;
    const lit = new Set([node.dataset.node]);
    drawing.querySelectorAll<SVGGElement>('[data-from]').forEach(edge => {
      if (edge.dataset.from !== node.dataset.node && edge.dataset.to !== node.dataset.node) return;
      edge.setAttribute('data-lit', '');
      lit.add(edge.dataset.from).add(edge.dataset.to);
    });
    drawing.querySelectorAll<SVGGElement>('[data-node]').forEach(item => item.toggleAttribute('data-lit', lit.has(item.dataset.node)));
    drawing.setAttribute('data-focused', '');
  });
  // A finger always leaves after the tap, so its selection stays until the next one.
  map.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch') clear(); });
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
    stage.scrollTop = 0;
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
