import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-blueyes-page',
  templateUrl: './blueyes.html',
})
export class EnWikiBlueyesPage {
  protected readonly modal = inject(ImageModal);
}
