import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-kael-page',
  templateUrl: './kael.html',
})
export class WikiCKaelPage {
  protected readonly modal = inject(ImageModal);
}
