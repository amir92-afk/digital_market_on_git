export function onPageReady(pageKey, callback) {
  const pageKeys = Array.isArray(pageKey) ? pageKey : [pageKey];

  const run = () => {
    const activePage = window.__spaCurrentPage;

    if (activePage) {
      if (!pageKeys.includes(activePage)) return;
      callback();
      return;
    }

    callback();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else if (!window.__spaCurrentPage) {
    queueMicrotask(run);
  }

  window.addEventListener("spa:page-loaded", run);
}
