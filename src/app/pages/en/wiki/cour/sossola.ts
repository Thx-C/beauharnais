import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-sossola-page',
  templateUrl: './sossola.html',
})
export class EnWikiCourSossolaPage {
  protected readonly modal = inject(ImageModal);
}
