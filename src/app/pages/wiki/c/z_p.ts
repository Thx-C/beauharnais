import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-z-p-page',
  templateUrl: './z_p.html',
})
export class WikiCZPPage {
  protected readonly modal = inject(ImageModal);
}
