/* ==========================================================================
   FINEDGE — INCLUDES.JS  (OPTIONAL)
   --------------------------------------------------------------------------
   Auto-injects includes/header.html and includes/footer.html into any
   element marked with data-include="header" or data-include="footer".

   Example, in a page's <body>:
     <div data-include="header"></div>
     <main> ... </main>
     <div data-include="footer"></div>

   IMPORTANT LIMITATION (flagging as instructed — this is an assumption
   I'm making since the brief specifies no build tools):
   fetch() cannot read local files over the file:// protocol in any
   modern browser — you'll get a silent CORS failure and an empty page
   if you just double-click index.html. This script only works when the
   site is served, e.g.:
     - VS Code "Live Server" extension
     - `npx live-server` from the project folder
     - GitHub Pages / any real web host
   If you and your project lead want true zero-setup (double-click and
   it works), skip this file and copy-paste header.html/footer.html
   directly into each page instead — both partials are written to drop
   in as-is either way.

   This script must load BEFORE js/main.js, since main.js looks for
   .nav-toggle / .main-nav in the DOM — those only exist after this
   script injects the header.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const includeTargets = document.querySelectorAll('[data-include]');
  if (!includeTargets.length) return;

  includeTargets.forEach((el) => {
    const name = el.getAttribute('data-include'); // "header" or "footer"
    const path = resolveIncludePath(name);

    fetch(path)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load include: ${path}`);
        }
        return response.text();
      })
      .then((html) => {
        el.outerHTML = html;
        // Re-run nav/scroll-reveal setup now that the header/footer exist
        document.dispatchEvent(new CustomEvent('finedge:include-loaded', { detail: { name } }));
      })
      .catch((err) => {
        console.error(
          `[FinEdge] ${err.message}. If you're opening this file directly ` +
          `(file://) instead of through a local server, that's why — see ` +
          `the comment at the top of js/includes.js.`
        );
      });
  });
});

/* Blog pages live one level deeper (blog/index.html), so the relative
   path to /includes/ needs an extra "../". We detect that via a data
   attribute on <body> so this file stays generic. Add
   <body data-depth="1"> on any page inside a subfolder. */
function resolveIncludePath(name) {
  const depth = Number(document.body.getAttribute('data-depth') || 0);
  const prefix = '../'.repeat(depth);
  return `${prefix}includes/${name}.html`;
}
