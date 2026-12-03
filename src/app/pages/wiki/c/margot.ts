import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-margot-page',
  templateUrl: './margot.html',
})
export class WikiCMargotPage {
  protected readonly modal = inject(ImageModal);
}
