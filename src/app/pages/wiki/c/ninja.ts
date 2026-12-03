import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-ninja-page',
  templateUrl: './ninja.html',
})
export class WikiCNinjaPage {
  protected readonly modal = inject(ImageModal);
}
