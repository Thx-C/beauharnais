import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-nova-page',
  templateUrl: './nova.html',
})
export class WikiCNovaPage {
  protected readonly modal = inject(ImageModal);
}
