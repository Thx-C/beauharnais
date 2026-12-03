import { Component, DOCUMENT, effect, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Language } from './core/language';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { ImageModalView } from './layout/image-modal-view';

@Component({
  imports: [RouterOutlet, Header, Footer, ImageModalView],
  selector: 'app-root',
  templateUrl: './app.html',
  host: { '(window:scroll)': 'onScroll()' },
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly lang = inject(Language);
  private lastScrollTop = 0;

  protected headerHidden = false;

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.lang.lang();
    });
  }

  /** Hide the header when scrolling down, show it again when scrolling up. */
  protected onScroll(): void {
    const top = this.document.defaultView?.scrollY ?? this.document.documentElement.scrollTop;
    this.headerHidden = top > this.lastScrollTop && top > 100;
    this.lastScrollTop = Math.max(top, 0);
  }
}
