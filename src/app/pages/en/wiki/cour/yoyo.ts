import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-yoyo-page',
  templateUrl: './yoyo.html',
})
export class EnWikiCourYoyoPage {
  protected readonly modal = inject(ImageModal);
}
