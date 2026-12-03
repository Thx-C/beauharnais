import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-labarof-page',
  templateUrl: './labarof.html',
})
export class EnWikiCourLabarofPage {
  protected readonly modal = inject(ImageModal);
}
