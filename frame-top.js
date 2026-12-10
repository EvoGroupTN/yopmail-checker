// MAIN-world, document_start. Runs before any YOPmail script.
//
// YOPmail decides it is a mail sub-frame when `window.parent !== window`. Framed by
// the popup, the webmail page therefore silently dropped the mailbox reload after a
// passed human check. Let the page directly under the popup see itself as top-level.
(function () {
  'use strict';
  if (window.parent === window) return;
  try {
    // Same-origin parent: one of YOPmail's own sub-frames, leave it alone.
    void window.parent.document;
    return;
  } catch (err) {
    // Cross-origin parent: this is the frame the popup created.
  }
  window.__yopmailCheckerHost = window.parent;
  window.parent = window;
})();
