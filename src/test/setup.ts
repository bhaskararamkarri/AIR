import '@testing-library/jest-dom/vitest';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function () {};
}

if (!window.matchMedia) {
  window.matchMedia = (media: string) => Object.assign(new EventTarget(), {
    media, matches: media.includes('prefers-reduced-motion'), onchange: null,
    addListener() {}, removeListener() {},
  });
}

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

if (typeof CSS !== 'undefined' && !CSS.supports) {
  CSS.supports = () => false;
}
