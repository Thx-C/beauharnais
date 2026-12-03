import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-redy-page',
  templateUrl: './redy.html',
})
export class EnWikiRedyPage {
  protected readonly modal = inject(ImageModal);
}
