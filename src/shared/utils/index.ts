export * from './date.utils';
export * from './currency.utils';
export * from './phone.utils';
export * from './string.utils';
export * from './number.utils';
export * from './array.utils';
export * from './object.utils';

/**
 * Scroll smooth helper to target element ID or ref
 */
export function smoothScrollTo(elementIdOrRef: string | HTMLElement | null) {
  if (!elementIdOrRef) return;
  if (typeof elementIdOrRef === 'string') {
    const el = document.getElementById(elementIdOrRef);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else if (elementIdOrRef instanceof HTMLElement) {
    elementIdOrRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
