import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-amau-page',
  templateUrl: './amau.html',
})
export class EnWikiCourAmauPage {
  protected readonly modal = inject(ImageModal);
}
