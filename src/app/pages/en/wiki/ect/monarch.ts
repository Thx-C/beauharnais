import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ect-monarch-page',
  templateUrl: './monarch.html',
})
export class EnWikiEctMonarchPage {
  protected readonly modal = inject(ImageModal);
}
