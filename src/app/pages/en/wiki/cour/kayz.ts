import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-kayz-page',
  templateUrl: './kayz.html',
})
export class EnWikiCourKayzPage {
  protected readonly modal = inject(ImageModal);
}
