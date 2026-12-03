import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-anisco-page',
  templateUrl: './anisco.html',
})
export class EnWikiCourAniscoPage {
  protected readonly modal = inject(ImageModal);
}
