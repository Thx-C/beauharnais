import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ninja-page',
  templateUrl: './ninja.html',
})
export class EnWikiNinjaPage {
  protected readonly modal = inject(ImageModal);
}
