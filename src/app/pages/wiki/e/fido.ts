import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-fido-page',
  templateUrl: './fido.html',
})
export class WikiEFidoPage {
  protected readonly modal = inject(ImageModal);
}
