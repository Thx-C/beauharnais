import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/**
 * Old static URLs ended in .html (e.g. /wiki/c/amau.html, /index.html).
 * Redirect them to the clean route instead of showing the 404 page.
 */
export const legacyHtmlRedirect: CanActivateFn = (_route, state) => {
  const [path, rest = ''] = state.url.split(/(?=[?#])/);
  if (!/\.html$/.test(path)) return true;
  const clean = path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/';
  return inject(Router).parseUrl(clean + rest);
};
