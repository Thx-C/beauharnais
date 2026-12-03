import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-mart-page',
  templateUrl: './mart.html',
})
export class WikiEMartPage {
  protected readonly modal = inject(ImageModal);
}
