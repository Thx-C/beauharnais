import { Injectable, signal } from '@angular/core';

/** Shared full-size image viewer (replaces the old per-page #imageModal). */
@Injectable({ providedIn: 'root' })
export class ImageModal {
  readonly src = signal<string | null>(null);

  open(src: string): void {
    this.src.set(src);
  }

  /** Convenience for `(click)="modal.openFrom($event)"` on an <img>. */
  openFrom(event: Event): void {
    const img = event.currentTarget as HTMLImageElement | null;
    if (img?.src) this.open(img.src);
  }

  close(): void {
    this.src.set(null);
  }
}
