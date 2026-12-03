import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-amau-page',
  templateUrl: './amau.html',
})
export class WikiCAmauPage {
  protected readonly modal = inject(ImageModal);
}
