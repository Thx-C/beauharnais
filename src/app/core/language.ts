import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

export type Lang = 'fr' | 'en';

const EN_PREFIX = /^\/en(?=\/|$|\?|#)/;

/** Current language, derived from the URL: anything under /en is English. */
@Injectable({ providedIn: 'root' })
export class Language {
  private readonly router = inject(Router);

  /** Current URL (path + query + fragment), updated on every navigation. */
  readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly lang = computed<Lang>(() => (EN_PREFIX.test(this.url()) ? 'en' : 'fr'));
  readonly isEnglish = computed(() => this.lang() === 'en');

  /** Path without the /en prefix, used to compare against nav targets. */
  readonly basePath = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return path.replace(EN_PREFIX, '') || '/';
  });

  /** Picks the French or English string depending on the current language. */
  t(fr: string, en: string): string {
    return this.isEnglish() ? en : fr;
  }

  /** Prefixes an internal path with /en when browsing in English. */
  localize(path: string): string {
    if (!this.isEnglish() || !path.startsWith('/') || EN_PREFIX.test(path)) return path;
    return path === '/' ? '/en' : '/en' + path;
  }

  /** URL of the current page in the other language. */
  switchUrl(): string {
    const url = this.url();
    if (this.isEnglish()) return url.replace(EN_PREFIX, '') || '/';
    return url === '/' ? '/en' : '/en' + url;
  }
}
