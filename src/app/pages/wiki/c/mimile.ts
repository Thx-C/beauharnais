import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-mimile-page',
  templateUrl: './mimile.html',
})
export class WikiCMimilePage {
  protected readonly modal = inject(ImageModal);
}
