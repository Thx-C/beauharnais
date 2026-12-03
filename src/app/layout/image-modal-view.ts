import { Component, inject } from '@angular/core';
import { ImageModal } from '../core/image-modal';

@Component({
  selector: 'app-image-modal',
  host: { '(document:keydown.escape)': 'modal.close()' },
  template: `
    <div class="modal" [class.active]="modal.src()" (click)="onBackdrop($event)">
      <span class="close-modal" (click)="modal.close()">&times;</span>
      <img class="modal-content" [src]="modal.src() ?? ''" alt="Image en grand" />
    </div>
  `,
})
export class ImageModalView {
  protected readonly modal = inject(ImageModal);

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.modal.close();
  }
}
