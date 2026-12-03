import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-trooper-page',
  templateUrl: './trooper.html',
})
export class EnWikiCourTrooperPage {
  protected readonly modal = inject(ImageModal);
}
