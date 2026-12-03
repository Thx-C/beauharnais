import { Component, inject } from '@angular/core';
import { ImageModal } from '../../core/image-modal';

@Component({
  selector: 'app-wiki-etienne-page',
  templateUrl: './etienne.html',
})
export class WikiEtiennePage {
  protected readonly modal = inject(ImageModal);
}
