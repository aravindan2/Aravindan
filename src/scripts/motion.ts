const preferenceKey = 'aravindan-motion-preference';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopScene = window.matchMedia('(min-width: 1024px) and (min-height: 700px)');

let userPrefersReduced = false;
let cleanup: (() => void) | undefined;
let runId = 0;
let currentButton: HTMLButtonElement | null = null;

try {
  userPrefersReduced = localStorage.getItem(preferenceKey) === 'reduce';
} catch {
  // Private browsing and storage-disabled contexts still get the system setting.
}

function finishCurrentScene() {
  cleanup?.();
  cleanup = undefined;
  document.documentElement.classList.remove('motion-desktop', 'motion-mobile');
  document.documentElement.removeAttribute('data-motion-mode');
}

function renderButton(button: HTMLButtonElement, isReduced: boolean) {
  button.hidden = false;
  button.disabled = reducedMotion.matches;
  button.setAttribute('aria-pressed', String(isReduced));
  button.textContent = reducedMotion.matches
    ? 'Reduced by system'
    : isReduced ? 'Motion reduced' : 'Reduce motion';
  button.setAttribute('aria-label', reducedMotion.matches
    ? 'Reduced motion is enabled by your system preference'
    : isReduced ? 'Turn on motion' : 'Reduce motion');
}

async function enableMotion(home: HTMLElement, stage: HTMLElement, thisRun: number) {
  try {
    document.documentElement.dataset.motionMode = 'full';
    if (desktopScene.matches && !reducedMotion.matches && !userPrefersReduced) {
      const module = await import('./scenes');
      if (thisRun !== runId || reducedMotion.matches || userPrefersReduced) return;
      cleanup = module.initPinnedSlides(home, stage);
    } else if (!reducedMotion.matches && !userPrefersReduced) {
      const module = await import('./scenes');
      if (thisRun !== runId || reducedMotion.matches || userPrefersReduced) return;
      cleanup = module.initMobileScenes(home, stage);
    }
  } catch (error) {
    finishCurrentScene();
    if (currentButton) currentButton.hidden = true;
    console.error('Homepage motion enhancement failed; static figures remain available.', error);
  }
}

async function initialize() {
  const thisRun = ++runId;
  finishCurrentScene();
  const home = document.querySelector<HTMLElement>('[data-motion-home]');
  const stage = home?.querySelector<HTMLElement>('[data-motion-stage]');
  const button = home?.querySelector<HTMLButtonElement>('[data-motion-toggle]') ?? null;
  currentButton = button;
  if (!home || !stage || !button) return;

  renderButton(button, reducedMotion.matches || userPrefersReduced);
  if (!button.dataset.motionBound) {
    button.dataset.motionBound = 'true';
    button.addEventListener('click', () => {
      if (reducedMotion.matches) return;
      userPrefersReduced = !userPrefersReduced;
      try { localStorage.setItem(preferenceKey, userPrefersReduced ? 'reduce' : 'full'); } catch {}
      renderButton(button, userPrefersReduced);
      initialize();
    });
  }

  if (reducedMotion.matches || userPrefersReduced) {
    document.documentElement.dataset.motionMode = 'reduce';
    return;
  }
  await enableMotion(home, stage, thisRun);
}

function refreshOnPreferenceChange() {
  initialize();
}

reducedMotion.addEventListener('change', refreshOnPreferenceChange);
desktopScene.addEventListener('change', refreshOnPreferenceChange);
document.addEventListener('astro:before-swap', finishCurrentScene);
document.addEventListener('astro:page-load', () => { void initialize(); });
window.addEventListener('pageshow', () => { void initialize(); });
void initialize();
