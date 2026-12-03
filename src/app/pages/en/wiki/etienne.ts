import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-etienne-page',
  templateUrl: './etienne.html',
})
export class EnWikiEtiennePage {
  protected readonly modal = inject(ImageModal);
}
