/* One application identity; install UI remains controlled by the browser. */
(() => {
  const script = document.currentScript;
  if (!window.isSecureContext || !('serviceWorker' in navigator) || !script) return;
  const root = new URL('../', script.src);
  const register = () => navigator.serviceWorker.register(new URL('sw.js', root), {
    scope: root.pathname, updateViaCache: 'none'
  }).catch(() => { /* Public navigation and login do not depend on offline support. */ });
  if (document.readyState === 'complete') void register();
  else window.addEventListener('load', register, { once: true });
})();
