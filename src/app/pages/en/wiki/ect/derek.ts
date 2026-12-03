import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ect-derek-page',
  templateUrl: './derek.html',
})
export class EnWikiEctDerekPage {
  protected readonly modal = inject(ImageModal);
}
