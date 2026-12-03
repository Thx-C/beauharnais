import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-bastien-page',
  templateUrl: './bastien.html',
})
export class WikiCBastienPage {
  protected readonly modal = inject(ImageModal);
}
