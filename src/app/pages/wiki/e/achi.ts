import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-achi-page',
  templateUrl: './achi.html',
})
export class WikiEAchiPage {
  protected readonly modal = inject(ImageModal);
}
