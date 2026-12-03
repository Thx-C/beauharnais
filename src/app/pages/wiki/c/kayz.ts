import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-kayz-page',
  templateUrl: './kayz.html',
})
export class WikiCKayzPage {
  protected readonly modal = inject(ImageModal);
}
