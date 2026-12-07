// Shared "back to all work" control for every Kjell piece.
// Usage: <script src="../back.js" defer></script> at the end of a piece's index.html.
// Adds a fixed ✕ top-left (same spot on every piece). Esc closes an open menu first, then goes back.
(() => {
  const css = `
  #kj-back { position: fixed; top: calc(12px + env(safe-area-inset-top)); left: calc(12px + env(safe-area-inset-left)); z-index: 20;
             width: 44px; height: 44px; display: grid; place-items: center; border-radius: 10px;
             background: rgba(18, 19, 23, 0.82); border: 1px solid #2e323b; color: #d2d4d8; text-decoration: none;
             backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); transition: opacity .3s, border-color .2s; }
  #kj-back:hover, #kj-back:focus-visible { border-color: #5a6070; outline: none; opacity: 1; }
  #kj-back svg { width: 18px; height: 18px; }
  body.idle:not(.open) #kj-back { opacity: .25; }
  body.open #kj-back { opacity: 0; pointer-events: none; } /* menu's own ✕ is showing; avoid two crosses */
  body.record #kj-back { display: none; }`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const a = document.createElement("a");
  a.id = "kj-back";
  a.href = "../";
  a.setAttribute("aria-label", "Close, back to all work");
  a.title = "All work (Esc)";
  a.innerHTML = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  document.body.appendChild(a);

  // Capture phase: runs before the piece's own Esc handler, so we can see whether a menu was open.
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (document.body.classList.contains("open")) return; // let the piece close its menu first
    location.href = a.href;
  }, true);
})();
