import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-mahdi-page',
  templateUrl: './mahdi.html',
})
export class EnWikiCourMahdiPage {
  protected readonly modal = inject(ImageModal);
}
