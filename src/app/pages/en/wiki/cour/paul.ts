import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-paul-page',
  templateUrl: './paul.html',
})
export class EnWikiCourPaulPage {
  protected readonly modal = inject(ImageModal);
}
