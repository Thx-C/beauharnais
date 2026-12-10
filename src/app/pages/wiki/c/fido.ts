import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-fido-page',
  templateUrl: './fido.html',
})
export class WikiCFidoPage {
  protected readonly modal = inject(ImageModal);
}
