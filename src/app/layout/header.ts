import { Component, inject, input, output, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Language } from '../core/language';

interface NavItem {
  path: string;
  fr: string;
  en: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  host: { style: 'display: contents', '(window:resize)': 'onResize()' },
  template: `
    <div class="header-content">
      <a class="logo-section" [routerLink]="lang.localize('/')">
        <div class="logo">
          <img src="/imgs/logo.png" [alt]="lang.t('Blason de la Famille', 'Family Crest')" width="50" height="50" />
        </div>
        <div class="site-title">{{ lang.t('MAISON BEAUHARNAIS', 'HOUSE OF THE BEAUHARNAIS') }}</div>
      </a>
      <button class="mobile-menu-btn" type="button" (click)="menuOpen.set(!menuOpen())">☰</button>
      <nav id="nav" [class.open]="menuOpen()">
        @for (item of items; track item.path) {
          <button
            class="nav-link"
            type="button"
            [class.active]="isActive(item.path)"
            (click)="go(lang.localize(item.path))"
          >
            {{ lang.t(item.fr, item.en) }}
          </button>
        }
        <button class="nav-link" id="lang-btn" type="button" (click)="go(lang.switchUrl())">
          {{ lang.isEnglish() ? 'FR' : 'EN' }}
        </button>
      </nav>
    </div>
  `,
})
export class Header {
  protected readonly lang = inject(Language);
  private readonly router = inject(Router);

  readonly menuOpen = signal(false);

  protected readonly items: NavItem[] = [
    { path: '/', fr: 'Accueil', en: 'Home' },
    { path: '/family', fr: 'Famille', en: 'Family' },
    { path: '/cabinet', fr: 'Cabinet', en: 'Cabinet' },
    { path: '/gallery', fr: 'Gallerie', en: 'Gallery' },
    { path: '/wiki', fr: 'Wiki', en: 'Wiki' },
    { path: '/links', fr: 'Liens', en: 'Links' },
  ];

  protected isActive(path: string): boolean {
    const current = this.lang.basePath().replace(/\/+$/, '') || '/';
    if (path === '/') return current === '/';
    return current === path || current.startsWith(path + '/');
  }

  protected onResize(): void {
    if (window.innerWidth > 768) this.menuOpen.set(false);
  }

  protected go(url: string): void {
    this.menuOpen.set(false);
    this.router.navigateByUrl(url);
  }
}
