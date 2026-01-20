/**
 * Debounce a function
 * Useful for search, scroll, DOM mutation handlers
 */
export function debounce(fn, delay = 300) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
