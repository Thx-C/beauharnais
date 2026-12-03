import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-sossola-page',
  templateUrl: './sossola.html',
})
export class WikiCSossolaPage {
  protected readonly modal = inject(ImageModal);
}
