import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ect-isco-page',
  templateUrl: './isco.html',
})
export class EnWikiEctIscoPage {
  protected readonly modal = inject(ImageModal);
}
