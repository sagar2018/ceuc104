/* ============================================================================
   CEUC104 — Shared Search & Filter Helpers
   ============================================================================ */

(function () {
  "use strict";

  function normalize(val) {
    return String(val == null ? "" : val).toLowerCase().trim();
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, wait || 120);
    };
  }

  function bindFilterControls(controlIds, onChange) {
    var elements = controlIds.map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);

    if (!elements.length) return;

    var handler = debounce(onChange, 100);
    elements.forEach(function (el) {
      if (el.tagName === "INPUT" && (el.type === "search" || el.type === "text")) {
        el.addEventListener("input", handler);
      } else {
        el.addEventListener("change", onChange);
      }
    });

    onChange();
  }

  window.CEUC104_SEARCH = {
    normalize: normalize,
    debounce: debounce,
    bindFilterControls: bindFilterControls
  };
})();
