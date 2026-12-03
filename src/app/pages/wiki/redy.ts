import { Component, inject } from '@angular/core';
import { ImageModal } from '../../core/image-modal';

@Component({
  selector: 'app-wiki-redy-page',
  templateUrl: './redy.html',
})
export class WikiRedyPage {
  protected readonly modal = inject(ImageModal);
}
