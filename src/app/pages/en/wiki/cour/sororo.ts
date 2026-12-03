import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-sororo-page',
  templateUrl: './sororo.html',
})
export class EnWikiCourSororoPage {
  protected readonly modal = inject(ImageModal);
}
