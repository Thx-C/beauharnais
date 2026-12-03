import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-ect-achi-page',
  templateUrl: './achi.html',
})
export class EnWikiEctAchiPage {
  protected readonly modal = inject(ImageModal);
}
