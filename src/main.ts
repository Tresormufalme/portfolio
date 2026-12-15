import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import * as THREE from 'three';
import { ParticleScene } from './three/scene';
import { profile } from './data/profile';
import { contentMap, hrefMap } from './render';
import { highlightJava } from './ui/highlight';
import { currentLang, locale, t } from './i18n';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll(s)] as T[];
const isDesktop = () => window.matchMedia('(min-width: 861px)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang = currentLang();

/* ------------------------------------------------------------------ */
/* 1. Contenu                                                          */
/* ------------------------------------------------------------------ */
function fillContent() {
  // Le HTML est déjà pré-rendu au build ; on resynchronise au cas où.
  for (const [key, html] of Object.entries(contentMap(lang))) {
    if (key === 'year') continue;
    const el = document.querySelector<HTMLElement>(`[data-${key}]`);
    if (el && !el.innerHTML.trim()) el.innerHTML = html;
  }
  $('[data-year]').textContent = String(new Date().getFullYear());
  for (const [key, href] of Object.entries(hrefMap())) {
    document.querySelector<HTMLAnchorElement>(`[data-${key}]`)?.setAttribute('href', href);
  }

  // marquee : contenu dupliqué pour une boucle continue
  const track = $('.marquee__track');
  track.innerHTML += track.innerHTML;
}

/* ------------------------------------------------------------------ */
/* 2. Smooth scroll                                                    */
/* ------------------------------------------------------------------ */
let lenis: Lenis;
let scene: ParticleScene | null = null;

function initScroll() {
  lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: !reduced });
  lenis.on('scroll', (e: Lenis) => {
    ScrollTrigger.update();
    if (scene) scene.scrollVelocity = e.velocity * 10;
    marqueeVelocity(e.velocity, e.direction);
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();

  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      e.preventDefault();
      document.body.classList.remove('menu-open');
      lenis.scrollTo(id === '#top' ? 0 : id, { duration: 1.8 });
    })
  );

  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  initSmartNav();
}

/* Barre de navigation vitrée : apparaît après le haut de page, se range en descendant, revient en remontant. */
function initSmartNav() {
  const nav = $('.nav');
  let lastY = 0;
  const update = (y: number) => {
    nav.classList.toggle('is-scrolled', y > 40);
    const down = y > lastY + 4;
    const up = y < lastY - 4;
    if (down && y > 320 && !document.body.classList.contains('menu-open')) nav.classList.add('is-hidden');
    else if (up || y < 320) nav.classList.remove('is-hidden');
    if (down || up) lastY = y;
  };
  lenis.on('scroll', (e: Lenis) => update(e.scroll));
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
}

/* ------------------------------------------------------------------ */
/* 3. Curseur + magnétisme + tilt                                     */
/* ------------------------------------------------------------------ */
function initCursor() {
  if (window.matchMedia('(hover: none)').matches) return;
  const cursor = $('.cursor');
  const dot = $('.cursor__dot');
  const ring = $('.cursor__ring');
  const label = $('.cursor__label');
  const dx = gsap.quickTo(dot, 'x', { duration: 0.1 });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.1 });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3' });
  window.addEventListener('pointermove', (e) => {
    cursor.classList.add('is-ready');
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  });
  document.addEventListener('pointerover', (e) => {
    const t = e.target as HTMLElement;
    const lab = t.closest<HTMLElement>('[data-cursor]');
    const hov = t.closest('a, button, [data-tilt]');
    cursor.classList.toggle('has-label', !!lab && !t.closest('.project__links'));
    cursor.classList.toggle('is-hover', !!hov);
    if (lab) label.textContent = lab.dataset.cursor ?? '';
  });
}

function initMagnetic() {
  if (window.matchMedia('(hover: none)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
    });
  });
}

function initTilt() {
  if (window.matchMedia('(hover: none)').matches) return;
  $$('[data-tilt], .project').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      gsap.to(el, { rotateY: (px - 0.5) * 12, rotateX: (0.5 - py) * 10, transformPerspective: 1000, duration: 0.6, ease: 'power3' });
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1.2, ease: 'elastic.out(1, 0.4)' }));
  });

  $$('.skill-group').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    })
  );
}

/* ------------------------------------------------------------------ */
/* 4. Marquee piloté par la vitesse de scroll                          */
/* ------------------------------------------------------------------ */
let marqueeTween: gsap.core.Tween;
function initMarquee() {
  marqueeTween = gsap.to('.marquee__track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1, paused: reduced });
  if (reduced) return;
  gsap.fromTo('.marquee', { rotate: -2 }, { rotate: 2, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true } });
}
function marqueeVelocity(v: number, dir: number) {
  if (!marqueeTween || reduced) return;
  const speed = (1 + Math.min(Math.abs(v) * 0.25, 6)) * (dir < 0 ? -1 : 1);
  gsap.to(marqueeTween, { timeScale: speed, duration: 0.2, overwrite: true, onComplete: () => {
    gsap.to(marqueeTween, { timeScale: dir < 0 ? -1 : 1, duration: 1.2 });
  } });
}

/* ------------------------------------------------------------------ */
/* 5. Révélations au scroll                                            */
/* ------------------------------------------------------------------ */
function initReveals() {
  if (reduced) {
    // mouvement réduit : tout est affiché d'emblée, sans animation au défilement
    gsap.set('.reveal-up', { opacity: 1, y: 0, filter: 'none' });
    gsap.set('.about__lead .w', { opacity: 1 });
    gsap.set('.timeline__line span', { scaleY: 1 });
    $$('.tl-item').forEach((el) => el.classList.add('is-on'));
    ScrollTrigger.create({ trigger: '.code-card', start: 'top 95%', onEnter: () => typeCode() });
    return;
  }
  // titres de section : lettres en 3D
  $$('[data-split]').forEach((el) => {
    const split = SplitText.create(el, { type: 'chars,lines', mask: 'lines', charsClass: 'char' });
    gsap.from(split.chars, {
      yPercent: 120, rotateX: -90, opacity: 0, transformOrigin: '50% 100%', stagger: 0.025, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  // reveal-up génériques (hors hero, gérés par l'intro)
  $$('.reveal-up').forEach((el) => {
    if (el.closest('.hero')) return;
    gsap.to(el, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // paragraphe "à propos" mot à mot
  gsap.to('.about__lead .w', {
    opacity: 1, stagger: 0.1, ease: 'none',
    scrollTrigger: { trigger: '.about__lead', start: 'top 80%', end: 'bottom 45%', scrub: true },
  });

  // compteurs
  $$('[data-stat]').forEach((el) => {
    const target = parseFloat(el.dataset.stat!);
    const dec = parseInt(el.dataset.dec ?? '0', 10);
    const o = { v: 0 };
    el.textContent = '0';
    gsap.to(o, {
      v: target, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => (el.textContent = o.v.toFixed(dec)),
    });
  });

  // photos : rideau, zoom et éventail au scroll
  gsap.from('.photo--front', {
    clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 1.8, ease: 'expo.inOut',
    scrollTrigger: { trigger: '.photo-stack', start: 'top 80%' },
  });
  gsap.from('.photo--front img', { scale: 1.4, duration: 2.2, ease: 'expo.out', scrollTrigger: { trigger: '.photo-stack', start: 'top 80%' } });
  gsap.fromTo('.photo--back', { rotate: -4, x: -40, y: 40, opacity: 0 }, {
    rotate: 7, x: 10, y: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '.photo-stack', start: 'top 90%', end: 'top 35%', scrub: 1 },
  });
  gsap.from('.photo-badge', { scale: 0, rotate: -180, duration: 1.6, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.photo-stack', start: 'top 70%' } });
  gsap.to('.photo--front img', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } });

  // code card : entrée 3D + frappe
  gsap.from('.code-card', {
    rotateY: -35, rotateX: 15, z: -200, opacity: 0, duration: 1.6, ease: 'expo.out', transformPerspective: 1200,
    scrollTrigger: { trigger: '.code-card', start: 'top 85%', onEnter: () => typeCode() },
  });

  // architecture
  gsap.from('.arch__node', {
    opacity: 0, y: 60, rotateX: -50, transformPerspective: 800, stagger: 0.15, duration: 1.2, ease: 'expo.out',
    scrollTrigger: { trigger: '.arch', start: 'top 80%' },
  });
  $$('.arch__link').forEach((link, i) => {
    const packet = $('.packet', link);
    const vertical = !isDesktop();
    gsap.fromTo(
      packet,
      vertical ? { y: 0, opacity: 0 } : { x: 0, opacity: 0 },
      {
        ...(vertical ? { y: () => link.clientHeight - 10 } : { x: () => link.clientWidth - 10 }),
        keyframes: { opacity: [0, 1, 1, 0] },
        duration: 1.4, ease: 'power2.inOut', repeat: -1, repeatDelay: 0.6, delay: i * 0.7,
      }
    );
  });

  // compétences
  gsap.from('.skill-group', {
    opacity: 0, y: 50, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.skills', start: 'top 85%' },
  });
  gsap.from('.skill-group li', {
    opacity: 0, x: -20, stagger: 0.025, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.skills', start: 'top 80%' },
  });

  // timeline
  gsap.to('.timeline__line span', {
    scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true },
  });
  $$('.tl-item').forEach((el) => {
    gsap.from(el.children, {
      opacity: 0, y: 40, stagger: 0.1, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 80%', onEnter: () => el.classList.add('is-on'), onLeaveBack: () => el.classList.remove('is-on') },
    });
  });

  // contact
  gsap.from('.contact__title .word', {
    yPercent: 110, rotate: 4, stagger: 0.12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.contact__title', start: 'top 85%' },
  });
  gsap.from('.contact__mail, .contact__links a', {
    opacity: 0, y: 30, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.contact__mail', start: 'top 95%' },
  });

  // le titre du hero s'éloigne en profondeur au scroll
  gsap.to('.hero__title', {
    yPercent: -30, opacity: 0.1, scale: 0.94, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* ------------------------------------------------------------------ */
/* 6. Code tapé                                                        */
/* ------------------------------------------------------------------ */
const JAVA = `@RestController
@RequestMapping("/api/v1/budget-lines")
@RequiredArgsConstructor
public class BudgetLineController {

  private final BudgetService service;

  @GetMapping("/program/{id}")
  public List<BudgetLineDto> byProgram(
      @PathVariable Long id) {
    return service.findByProgram(id);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasRole('FINANCE_ADMIN')")
  public BudgetLineDto update(@PathVariable Long id,
      @Valid @RequestBody BudgetLineRequest req) {
    return service.update(id, req);
  }
}
// ✓ 200 OK · optimistic lock · audit trail`;

let typed = false;
function typeCode() {
  if (typed) return;
  typed = true;
  const target = $('[data-typed]');
  const segments = highlightJava(JAVA);
  const spans = segments.map((s) => {
    const span = document.createElement('span');
    if (s.cls) span.className = s.cls;
    target.appendChild(span);
    return span;
  });
  if (reduced) {
    segments.forEach((s, i) => (spans[i].textContent = s.text));
    return;
  }
  let seg = 0;
  let ch = 0;
  const step = () => {
    for (let n = 0; n < 3 && seg < segments.length; n++) {
      spans[seg].textContent = segments[seg].text.slice(0, ++ch);
      if (ch >= segments[seg].text.length) { seg++; ch = 0; }
    }
    if (seg < segments.length) setTimeout(step, 16 + Math.random() * 18);
  };
  step();
}

/* ------------------------------------------------------------------ */
/* 7. Orbite 3D des technologies (sphère de tags)                      */
/* ------------------------------------------------------------------ */
function initOrbit() {
  const items = $$('.orbit__item');
  const n = items.length;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const base = items.map((_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r);
  });
  const state = { ry: 0, rx: 0.3, tx: 0.3, ty: 0, speed: reduced ? 0 : 0.25 };
  const wrap = $('.orbit-wrap');
  wrap.addEventListener('pointermove', (e) => {
    const r = wrap.getBoundingClientRect();
    state.ty = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
    state.tx = 0.3 - ((e.clientY - r.top) / r.height - 0.5) * 0.8;
  });
  wrap.addEventListener('pointerleave', () => { state.ty = 0; state.tx = 0.3; });

  let visible = false;
  ScrollTrigger.create({ trigger: wrap, start: 'top bottom', end: 'bottom top', onToggle: (s) => (visible = s.isActive) });

  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  gsap.ticker.add((_, dt) => {
    if (!visible) return;
    const R = Math.min(wrap.clientWidth * 0.4, 340);
    const Rv = wrap.clientHeight * 0.4;
    state.ry += (dt / 1000) * (state.speed + (reduced ? 0 : state.ty * 0.8));
    state.rx += (state.tx - state.rx) * 0.05;
    e.set(state.rx, state.ry, 0);
    items.forEach((el, i) => {
      v.copy(base[i]).applyEuler(e);
      const depth = (v.z + 1) / 2; // 0 = derrière, 1 = devant
      el.style.transform = `translate3d(${v.x * R}px, ${v.y * Rv}px, ${v.z * R}px)`;
      el.style.opacity = String(0.25 + depth * 0.75);
      el.style.zIndex = String(Math.round(depth * 100));
      el.style.filter = `blur(${(1 - depth) * 1.6}px)`;
    });
  });

  gsap.from('.orbit__center', { scale: 0.4, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: wrap, start: 'top 75%' } });
}

/* ------------------------------------------------------------------ */
/* 8. Projets : galerie horizontale épinglée                            */
/* ------------------------------------------------------------------ */
function initProjects() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    const track = $('.projects__track');
    const dist = () => track.scrollWidth - window.innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.projects', pin: true, start: 'top top', end: () => `+=${dist()}`, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (s) => gsap.set('.projects__progress span', { scaleX: s.progress }),
      },
    });
    $$('.project').forEach((card) => {
      gsap.fromTo(card, { rotateY: -28, z: -160, opacity: 0.3 }, {
        rotateY: 0, z: 0, opacity: 1, ease: 'power2.out', transformPerspective: 1400,
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 105%', end: 'left 55%', scrub: true },
      });
      gsap.from($$('.chart i', card), {
        scaleY: 0, stagger: 0.05, ease: 'expo.out', duration: 1,
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 80%' },
      });
    });
  });
  mm.add('(max-width: 860px)', () => {
    $$('.project').forEach((card) => {
      gsap.from(card, { y: 80, rotateX: -18, opacity: 0, transformPerspective: 1000, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 88%' } });
    });
  });
}

/* ------------------------------------------------------------------ */
/* 9. Particules : une forme par section                               */
/* ------------------------------------------------------------------ */
// Palette « coucher de soleil » : orange -> corail -> rose -> magenta -> violet -> retour à l'orange.
// Chaque section emprunte la teinte claire de sa voisine, pour que les couleurs se fondent l'une dans l'autre.
// Toutes les couleurs d'accent gardent un contraste d'au moins 6:1 sur le fond.
type State = { shape: number; x: number; y: number; scale: number; a: string; b: string; opacity: number; hud: string; accent: string; accent2: string };
const STATES: Record<string, State> = {
  hero:       { shape: 1, x: 2.7,  y: 0.1, scale: 1,    a: '#ff5a1f', b: '#ffc08a', opacity: 1,    hud: t('hud.hero', lang), accent: '#ff7a3d', accent2: '#ffb57a' },
  about:      { shape: 2, x: -3.4, y: 0.3, scale: 0.9,  a: '#ff4b3e', b: '#ffb08a', opacity: 0.45, hud: t('hud.about', lang), accent: '#ff6f61', accent2: '#ffb57a' },
  stack:      { shape: 3, x: 3.6,  y: 0.2, scale: 0.85, a: '#f0436f', b: '#ffab8f', opacity: 0.55, hud: t('hud.stack', lang), accent: '#ff5f8f', accent2: '#ffab8f' },
  projects:   { shape: 4, x: 0,    y: 0.4, scale: 1.2,  a: '#d63fa0', b: '#ffa3c0', opacity: 0.32, hud: t('hud.projects', lang), accent: '#f062c0', accent2: '#ffa3c0' },
  experience: { shape: 5, x: 3.6,  y: 0,   scale: 0.95, a: '#7b5cff', b: '#f7a8e0', opacity: 0.7,  hud: t('hud.experience', lang), accent: '#a58bff', accent2: '#f7a8e0' },
  contact:    { shape: 6, x: 2.6,  y: 0.2, scale: 1.05, a: '#ff5a1f', b: '#d4c6ff', opacity: 0.85, hud: t('hud.contact', lang), accent: '#ff7a3d', accent2: '#d4c6ff' },
};
const ORDER = Object.keys(STATES);

function applyState(name: string, instant = false) {
  const s = STATES[name];
  if (!s) return;
  const d = instant ? 0 : 1;
  const mobile = !isDesktop();
  // HUD + liens actifs + accent CSS
  $('.shape-hud__idx').textContent = String(ORDER.indexOf(name) + 1).padStart(2, '0');
  $('.shape-hud__name').textContent = s.hud;
  $$('.nav__links a').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${name}`));
  gsap.to(document.documentElement, { '--accent': s.accent, '--accent-2': s.accent2, duration: 1.4 * d, ease: 'sine.inOut' });

  if (!scene) return;
  const u = scene.uniforms;
  gsap.to(u.uProgress, { value: s.shape, duration: 2.6 * d, ease: 'power2.inOut', overwrite: true });
  gsap.to(scene.group.position, { x: mobile ? 0 : s.x, y: mobile ? s.y + 0.6 : s.y, duration: 2.4 * d, ease: 'power3.inOut', overwrite: true });
  const sc = mobile ? s.scale * 0.72 : s.scale;
  gsap.to(scene.group.scale, { x: sc, y: sc, z: sc, duration: 2.4 * d, ease: 'power3.inOut', overwrite: true });
  // sur mobile les particules passent derrière le texte : on les atténue davantage pour la lisibilité
  gsap.to(u.uOpacity, { value: mobile ? s.opacity * 0.42 : s.opacity, duration: 1.6 * d, overwrite: true });
  const ca = new THREE.Color(s.a);
  const cb = new THREE.Color(s.b);
  gsap.to(u.uColorA.value, { r: ca.r, g: ca.g, b: ca.b, duration: 2 * d, overwrite: true });
  gsap.to(u.uColorB.value, { r: cb.r, g: cb.g, b: cb.b, duration: 2 * d, overwrite: true });
}

function initSceneStates() {
  // le repère vertical s'efface au pied de page pour ne pas chevaucher « Haut de page »
  ScrollTrigger.create({
    trigger: '.footer', start: 'top bottom',
    onToggle: (self) => gsap.to('.shape-hud', { autoAlpha: self.isActive ? 0 : 1, duration: 0.5 }),
  });
  $$('[data-section]').forEach((sec) => {
    const name = sec.dataset.section!;
    ScrollTrigger.create({
      trigger: sec, start: 'top 55%', end: 'bottom 55%',
      onToggle: (self) => self.isActive && applyState(name),
    });
  });
}

/* ------------------------------------------------------------------ */
/* 10. Divers : horloge, menu                                          */
/* ------------------------------------------------------------------ */
function initMisc() {
  const clock = $('[data-clock]');
  const fmt = new Intl.DateTimeFormat(locale[lang].intl, { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: profile.timezone });
  const tick = () => (clock.textContent = fmt.format(new Date()));
  tick();
  setInterval(tick, 1000);

  // sélecteur FR / EN : le choix est mémorisé pour les prochaines visites
  $$<HTMLAnchorElement>('.lang a[data-lang]').forEach((a) =>
    a.addEventListener('click', (e) => {
      try { localStorage.setItem('lang', a.dataset.lang!); } catch { /* stockage indisponible */ }
      if (location.hash) { e.preventDefault(); location.href = a.pathname + location.hash; }
    })
  );

  $('.nav__burger').addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    if (open) gsap.fromTo('.menu a', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'expo.out', delay: 0.2 });
  });
}

/* ------------------------------------------------------------------ */
/* 11. Preloader + intro                                               */
/* ------------------------------------------------------------------ */
function intro() {
  const count = $('[data-count]');
  const o = { v: 0 };
  const tl = gsap.timeline();
  tl.to(o, { v: 100, duration: reduced ? 0.3 : 2.4, ease: 'power2.inOut', onUpdate: () => (count.textContent = String(Math.round(o.v))) })
    .to('.loader__bar span', { scaleX: 1, duration: reduced ? 0.3 : 2.4, ease: 'power2.inOut' }, 0)
    .to('.loader__logs p', { opacity: 1, stagger: 0.6, duration: 0.3 }, 0.2)
    .to('.loader__inner', { opacity: 0, y: -30, duration: 0.6, ease: 'power3.in' })
    .to('.loader__panel--top', { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '<0.3')
    .to('.loader__panel--bottom', { yPercent: 100, duration: 1.2, ease: 'expo.inOut' }, '<')
    .add(() => {
      document.body.classList.remove('is-loading');
      $('.loader').style.pointerEvents = 'none';
      lenis.start();
    }, '<0.2');

  // reconstruction des particules : chaos -> planète
  if (scene) {
    tl.fromTo(scene.uniforms.uProgress, { value: 0 }, { value: 1, duration: 3.2, ease: 'power3.inOut' }, '<-0.4');
  }
  tl.from('.hero__title .word', { yPercent: 115, rotate: 5, duration: 1.5, stagger: 0.12, ease: 'expo.out' }, '<0.5')
    .to('.hero .reveal-up', { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, stagger: 0.08, ease: 'expo.out' }, '<0.4')
    .from('.nav > *', { y: -30, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out' }, '<')
    .from('.hero__scroll, .shape-hud', { opacity: 0, duration: 1 }, '<0.3')
    .add(() => {
      $('.loader').remove();
      initSceneStates();
      ScrollTrigger.refresh();
    });
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */
fillContent();
try {
  scene = new ParticleScene($<HTMLCanvasElement>('canvas.webgl'));
  applyState('hero', true);
  scene.uniforms.uProgress.value = 0;
} catch (err) {
  console.warn('WebGL indisponible', err);
}
initScroll();
initCursor();
initMagnetic();
initTilt();
initMarquee();
initOrbit();
initProjects();
initReveals();
initMisc();
document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
  intro();
});
