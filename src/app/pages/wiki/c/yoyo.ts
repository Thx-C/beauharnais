import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-yoyo-page',
  templateUrl: './yoyo.html',
})
export class WikiCYoyoPage {
  protected readonly modal = inject(ImageModal);
}
