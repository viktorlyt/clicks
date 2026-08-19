function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, limit) {
  let lastcall = 0;
  return function (...args) {
    const now = Date.now();
    if (lastcall - now >= limit) {
      lastcall = now;
      fn.apply(this, args);
    }
  };
}
