import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-trooper-page',
  templateUrl: './trooper.html',
})
export class WikiCTrooperPage {
  protected readonly modal = inject(ImageModal);
}
