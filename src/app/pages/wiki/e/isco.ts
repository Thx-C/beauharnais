import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-isco-page',
  templateUrl: './isco.html',
})
export class WikiEIscoPage {
  protected readonly modal = inject(ImageModal);
}
