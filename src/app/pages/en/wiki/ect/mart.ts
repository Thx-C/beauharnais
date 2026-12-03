import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ect-mart-page',
  templateUrl: './mart.html',
})
export class EnWikiEctMartPage {
  protected readonly modal = inject(ImageModal);
}
