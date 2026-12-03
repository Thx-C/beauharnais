import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-bastien-page',
  templateUrl: './bastien.html',
})
export class EnWikiCourBastienPage {
  protected readonly modal = inject(ImageModal);
}
