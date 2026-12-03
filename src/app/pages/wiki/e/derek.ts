import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-derek-page',
  templateUrl: './derek.html',
})
export class WikiEDerekPage {
  protected readonly modal = inject(ImageModal);
}
