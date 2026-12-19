import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function initPinnedSlides(home: HTMLElement, stage: HTMLElement) {
  const track = home.querySelector<HTMLElement>('[data-slide-track]');
  const panels = [...home.querySelectorAll<HTMLElement>('[data-slide-panel]')];
  const projectPanels = [...home.querySelectorAll<HTMLElement>('[data-project-panel]')];
  const media = stage.querySelector<HTMLElement>('[data-stage-media]');
  const images = [...stage.querySelectorAll<HTMLElement>('[data-stage-image]')];
  if (!track || !media || panels.length < 2) return () => {};

  const mediaQuery = gsap.matchMedia();
  let context: gsap.Context | undefined;
  let clickHandler: ((event: MouseEvent) => void) | undefined;
  let activeIndex = -1;
  let deckStart = 0;

  const setActivePanel = (index: number) => {
    const bounded = Math.max(0, Math.min(panels.length - 1, index));
    if (bounded === activeIndex) return;
    const focused = document.activeElement;
    panels.forEach((panel, panelIndex) => {
      const isActive = panelIndex === bounded;
      panel.tabIndex = -1;
      panel.toggleAttribute('inert', !isActive);
      panel.setAttribute('aria-hidden', String(!isActive));
      if (!isActive && focused instanceof HTMLElement && panel.contains(focused)) {
        panels[bounded]?.focus({ preventScroll: true });
      }
    });
    activeIndex = bounded;
  };

  try {
    mediaQuery.add('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      home.classList.add('motion-desktop');
      deckStart = home.getBoundingClientRect().top + window.scrollY;
      panels.forEach((panel, index) => { panel.dataset.slideIndex = String(index); });
      setActivePanel(0);

      context = gsap.context(() => {
        gsap.set(images, { opacity: 0, scale: .97, y: 24, rotation: 2, zIndex: 0, transformOrigin: '50% 50%' });
        if (images[0]) gsap.set(images[0], { opacity: 1, scale: 1, y: 0, rotation: 0, zIndex: 2 });
        gsap.set(media, { clipPath: 'inset(0% round 1px)' });

        const timeline = gsap.timeline({
          scrollTrigger: {
            id: 'home-slide-deck',
            trigger: home,
            start: 'top top',
            end: () => `+=${home.clientHeight * (panels.length - 1)}`,
            pin: home,
            pinSpacing: true,
            scrub: true,
            snap: {
              snapTo: 1 / (panels.length - 1),
              directional: false,
              inertia: false,
              delay: .08,
              duration: { min: .18, max: .5 },
              ease: 'power2.inOut',
            },
            invalidateOnRefresh: true,
            onUpdate: self => setActivePanel(Math.round(self.progress * (panels.length - 1))),
          },
        });

        timeline.to(track, {
          y: () => -home.clientHeight * (panels.length - 1),
          duration: panels.length - 1,
          ease: 'none',
        }, 0);

        projectPanels.forEach((panel, projectIndex) => {
          const projectId = panel.dataset.projectId;
          const image = images.find(item => item.dataset.stageImage === projectId);
          if (!projectId || !image) return;
          const slideIndex = Number(panel.dataset.slideIndex);
          const transition = slideIndex - 1;
          if (projectIndex === 0) {
            timeline
              .to(image, { opacity: 1, scale: 1, y: 0, rotation: 0, zIndex: 2, duration: .2 }, transition + .18);
          } else {
            const previousId = projectPanels[projectIndex - 1]?.dataset.projectId;
            const previousImage = images.find(item => item.dataset.stageImage === previousId);
            timeline
              .to(previousImage ? [previousImage] : [], { scale: .96, y: -34, rotation: -3, zIndex: 0, duration: .28 }, transition + .12)
              .to(previousImage ? [previousImage] : [], { opacity: 0, duration: .14 }, transition + .23)
              .fromTo(image, { opacity: 0 }, { opacity: 1, duration: .08, immediateRender: false }, transition + .22)
              .fromTo(image, { scale: .96, y: 34, rotation: 3, zIndex: 2 }, { scale: 1, y: 0, rotation: 0, zIndex: 2, duration: .34, immediateRender: false }, transition + .22);
          }
        });

        const archivePanel = home.querySelector<HTMLElement>('.archive-section');
        const archiveIndex = Number(archivePanel?.dataset.slideIndex ?? panels.length - 4);
        const archiveRule = home.querySelector<HTMLElement>('[data-archive-rule]');
        const foldedCorner = home.querySelector<HTMLElement>('.folded-corner');
        const notesPanel = home.querySelector<HTMLElement>('.notes');
        const contactPanel = home.querySelector<HTMLElement>('.contact-section');
        const closingSheets = [...(contactPanel?.querySelectorAll<SVGElement>('.closing-sheet') ?? [])];

        if (archivePanel) {
          timeline
            .to(media, { clipPath: 'inset(39% 42% 39% 42% round 2px)', duration: .2 }, archiveIndex - 1)
            .to(stage, { autoAlpha: 0, duration: .28 }, archiveIndex - .72);
        }
        if (archiveRule) timeline.fromTo(archiveRule, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: .6, ease: 'none', immediateRender: false }, archiveIndex - .85);
        if (foldedCorner && notesPanel) {
          const index = Number(notesPanel.dataset.slideIndex);
          timeline.fromTo(foldedCorner, { rotation: -80, scale: .65 }, { rotation: 0, scale: 1, duration: .55, ease: 'none', immediateRender: false }, index - .8);
        }
        if (closingSheets.length && contactPanel) {
          const index = Number(contactPanel.dataset.slideIndex);
          closingSheets.forEach((sheet, sheetIndex) => {
            timeline.fromTo(sheet, { x: (sheetIndex + 1) * 8, y: (sheetIndex + 1) * 5, rotation: (sheetIndex + 1) * 3 }, { x: 0, y: 0, rotation: 0, duration: .65, ease: 'none', immediateRender: false }, index - .65);
          });
        }

        const goToPanel = (panel: HTMLElement, hash?: string) => {
          const scrollTrigger = timeline.scrollTrigger;
          if (!scrollTrigger) return;
          const index = Number(panel.dataset.slideIndex);
          if (hash) history.replaceState(null, '', `${location.pathname}${location.search}${hash}`);
          window.scrollTo(0, deckStart + home.clientHeight * index);
        };

        clickHandler = event => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
          if (!anchor) return;
          const url = new URL(anchor.href, location.href);
          if (url.origin !== location.origin || !url.hash) return;
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          const panel = target?.closest<HTMLElement>('[data-slide-panel]');
          if (!panel) return;
          event.preventDefault();
          goToPanel(panel, url.hash);
        };
        document.addEventListener('click', clickHandler);

        if (location.hash) {
          const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
          const panel = target?.closest<HTMLElement>('[data-slide-panel]');
          if (panel) requestAnimationFrame(() => goToPanel(panel));
        }
      }, home);

      document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
      const imagesReady = images.map(img => (img as HTMLImageElement).decode?.().catch(() => undefined));
      Promise.all(imagesReady).then(() => ScrollTrigger.refresh());
      window.addEventListener('pageshow', () => ScrollTrigger.refresh(), { once: true });

      return () => {
        if (clickHandler) document.removeEventListener('click', clickHandler);
        context?.revert();
        home.classList.remove('motion-desktop');
        panels.forEach(panel => { panel.removeAttribute('inert'); panel.removeAttribute('aria-hidden'); panel.removeAttribute('tabindex'); });
      };
    });
  } catch (error) {
    context?.revert();
    mediaQuery.revert();
    home.classList.remove('motion-desktop');
    throw error;
  }

  return () => {
    if (clickHandler) document.removeEventListener('click', clickHandler);
    mediaQuery.revert();
    home.classList.remove('motion-desktop');
    panels.forEach(panel => { panel.removeAttribute('inert'); panel.removeAttribute('aria-hidden'); panel.removeAttribute('tabindex'); });
  };
}

function initSectionSlides() {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-slide-panel]')];
  if (!sections.length) return () => {};

  const context = gsap.context(() => {
    sections.forEach(section => {
      gsap.fromTo(section, {
        y: () => Math.min(96, window.innerHeight * .12),
        autoAlpha: .55,
        scale: .985,
      }, {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: 'top 94%',
          end: 'top 42%',
          scrub: .65,
          invalidateOnRefresh: true,
        },
      });
    });
  }, document.body);

  return () => context.revert();
}

export function initDesktopScenes(home: HTMLElement, stage: HTMLElement, animateEntrance: boolean) {
  const mediaQuery = gsap.matchMedia();
  let context: gsap.Context | undefined;
  let entrance: gsap.core.Timeline | undefined;
  const scrollFinishEntrance = () => {
    if (window.scrollY > 8 && entrance && entrance.progress() < 1) {
      entrance.progress(1).kill();
    }
  };

  try {
    mediaQuery.add('(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      const media = stage.querySelector<HTMLElement>('[data-stage-media]');
      const images = [...stage.querySelectorAll<HTMLElement>('[data-stage-image]')];
      const back = stage.querySelector<SVGElement>('[data-sheet="back"]');
      const middle = stage.querySelector<SVGElement>('[data-sheet="middle"]');
      const front = stage.querySelector<SVGElement>('[data-sheet="front"]');
      const corners = {
        tl: stage.querySelector<SVGElement>('.corner-tl'),
        tr: stage.querySelector<SVGElement>('.corner-tr'),
        bl: stage.querySelector<SVGElement>('.corner-bl'),
        br: stage.querySelector<SVGElement>('.corner-br'),
      };
      const network = [...stage.querySelectorAll<SVGPathElement>('.stage-network path')];
      const grid = stage.querySelector<SVGElement>('[fill^="url(#home-motion-stage-grid)"]');
      const rows = [...home.querySelectorAll<HTMLElement>('[data-featured-row]')];
      const workHeading = home.querySelector<HTMLElement>('#work');
      const archiveHeading = document.querySelector<HTMLElement>('[data-archive-heading]');
      const archiveRule = document.querySelector<HTMLElement>('[data-archive-rule]');
      const foldedCorner = document.querySelector<HTMLElement>('.folded-corner');
      const notesHeading = document.querySelector<HTMLElement>('.notes-heading');
      const contact = document.querySelector<HTMLElement>('.contact-section');
      const closingSheets = [...(contact?.querySelectorAll<SVGElement>('.closing-sheet') ?? [])];
      const required = [media, back, middle, front, corners.tl, corners.tr, corners.bl, corners.br];
      if (required.some(item => !item) || !rows.length) return () => {};
      const slideCleanup = initSectionSlides();

      context = gsap.context(() => {
        gsap.set(images, { opacity: 0, scale: 0.88, y: 20, transformOrigin: '50% 50%' });
        gsap.set(media, { clipPath: 'inset(39% 42% 39% 42% round 2px)' });

        if (animateEntrance && performance.now() < 900) {
          entrance = gsap.timeline({ defaults: { ease: 'power2.out' } });
          entrance
            .fromTo(back, { x: 16, y: 16, rotation: -8 }, { x: 0, y: 0, rotation: -3, duration: .65 })
            .fromTo(middle, { x: 32, y: 24, rotation: 5 }, { x: 0, y: 0, rotation: 2, duration: .65 }, .07)
            .fromTo(front, { x: 56, y: 35, rotation: -2 }, { x: 0, y: 0, rotation: 0, duration: .65 }, .14)
            .fromTo(network, { strokeDashoffset: 460 }, { strokeDashoffset: 0, duration: .45, stagger: .025, ease: 'none' }, .34)
            .fromTo(Object.values(corners), { scale: .34, opacity: .3 }, { scale: 1, opacity: 1, duration: .45, stagger: .07, transformOrigin: 'center' }, .5);
          window.addEventListener('scroll', scrollFinishEntrance, { passive: true, once: true });
          entrance.eventCallback('onComplete', () => window.removeEventListener('scroll', scrollFinishEntrance));
        }

        rows.forEach((row, index) => {
          const slug = row.dataset.projectId;
          const image = images.find(item => item.dataset.stageImage === slug);
          const heading = row.querySelector<HTMLElement>('h3');
          if (!slug || !image || !heading) return;

          const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: index === 0 ? workHeading ?? heading : heading,
              start: 'top 86%',
              end: 'top 38%',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          if (index === 0) {
            timeline
              .to(media, { clipPath: 'inset(0% 0% 0% 0% round 1px)', duration: .48 }, .3)
              .to(image, { opacity: 1, scale: 1, y: 0, duration: .48 }, .3)
              .to(grid, { opacity: .1, duration: .65 }, .3)
              .to(stage.querySelector('.stage-margin-note'), { opacity: .15, duration: .25 }, .74);
          } else {
            const previousImage = rows[index - 1]?.dataset.projectId
              ? images.find(item => item.dataset.stageImage === rows[index - 1]?.dataset.projectId)
              : undefined;
            const connectionKind = slug === 'connection-miner';
            timeline
              .to(previousImage ? [previousImage] : [], { opacity: 0, rotationY: -80, duration: .28 }, .12)
              .fromTo(image, { opacity: 0, rotationY: 80, scale: .98, y: 0 }, { opacity: 1, rotationY: 0, scale: 1, y: 0, duration: .3, immediateRender: false }, .25)
              .fromTo(network, { strokeDashoffset: 460 }, { strokeDashoffset: 0, duration: .4, stagger: .035, ease: 'none', immediateRender: false }, .34)
              .to(stage.querySelector('.stage-margin-note'), { opacity: connectionKind ? .2 : .45, duration: .2 }, .72);
          }
        });

        if (archiveHeading && archiveRule) {
          gsap.fromTo(archiveRule, { scaleX: 0, transformOrigin: 'left center' }, {
            scaleX: 1,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: archiveHeading, start: 'top 92%', end: 'top 58%', scrub: true, invalidateOnRefresh: true },
          });
        }
        if (foldedCorner && notesHeading) {
          gsap.fromTo(foldedCorner, { rotation: -80, scale: .65 }, {
            rotation: 0, scale: 1, ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: notesHeading, start: 'top 90%', end: 'top 62%', scrub: true, invalidateOnRefresh: true },
          });
        }
        if (contact && closingSheets.length) {
          const ending = gsap.timeline({
            scrollTrigger: { trigger: contact, start: 'top bottom', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
          });
          ending
            .to(closingSheets[0], { x: 0, y: 0, rotation: 0 }, 0)
            .to(closingSheets[1], { x: 0, y: 0, rotation: 0 }, 0)
            .to(closingSheets[2], { x: 0, y: 0, rotation: 0 }, 0);
        }
      }, home);

      home.classList.add('motion-desktop');
      const refreshWhenReady = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refreshWhenReady).catch(() => {});
      const imagesReady = images.map(img => (img as HTMLImageElement).decode?.().catch(() => undefined));
      Promise.all(imagesReady).then(refreshWhenReady);
      window.addEventListener('pageshow', refreshWhenReady);
      return () => {
        window.removeEventListener('scroll', scrollFinishEntrance);
        window.removeEventListener('pageshow', refreshWhenReady);
        entrance?.kill();
        context?.revert();
        slideCleanup();
        home.classList.remove('motion-desktop');
      };
    });
  } catch (error) {
    entrance?.kill();
    context?.revert();
    mediaQuery.revert();
    home.classList.remove('motion-desktop');
    throw error;
  }

  return () => {
    window.removeEventListener('scroll', scrollFinishEntrance);
    entrance?.kill();
    mediaQuery.revert();
    home.classList.remove('motion-desktop');
  };
}

export function initMobileScenes(home: HTMLElement, stage: HTMLElement) {
  const figures = [...home.querySelectorAll<HTMLElement>('[data-project-media]')];
  let frame = 0;
  let disposed = false;

  const update = () => {
    frame = 0;
    if (disposed) return;
    const viewport = window.innerHeight || 1;
    const heroProgress = clamp01(window.scrollY / Math.max(1, viewport * .25));
    home.style.setProperty('--hero-scroll-progress', `${heroProgress}`);

    figures.forEach(figure => {
      const rect = figure.getBoundingClientRect();
      const begin = viewport * .9;
      const finish = viewport * .55;
      const progress = clamp01((begin - rect.top) / (begin - finish));
      const inset = (1 - progress) * 36;
      figure.style.setProperty('--motion-clip', `${inset}% ${inset}% ${inset}% ${inset}%`);
      figure.style.setProperty('--corner-reveal', `${progress}`);
      figure.style.setProperty('--image-progress', `${progress}`);
    });

    const sheets = stage.querySelectorAll<SVGElement>('[data-sheet]');
    sheets.forEach((sheet, index) => {
      const initial = [8, -5, 2][index] ?? 0;
      const translate = (1 - heroProgress) * (index + 1) * 3;
      sheet.style.transform = `rotate(${initial * (1 - heroProgress)}deg) translateY(${translate}px)`;
    });
    stage.style.setProperty('--mobile-bracket-opacity', `${.35 + heroProgress * .65}`);
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

  home.classList.add('motion-mobile');
  const slideCleanup = initSectionSlides();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  schedule();

  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('pageshow', schedule);
    figures.forEach(figure => {
      figure.style.removeProperty('--motion-clip');
      figure.style.removeProperty('--corner-reveal');
      figure.style.removeProperty('--image-progress');
    });
    home.style.removeProperty('--hero-scroll-progress');
    stage.querySelectorAll<SVGElement>('[data-sheet]').forEach(sheet => sheet.style.removeProperty('transform'));
    stage.style.removeProperty('--mobile-bracket-opacity');
    slideCleanup();
    home.classList.remove('motion-mobile');
  };
}
