import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-nova-page',
  templateUrl: './nova.html',
})
export class EnWikiCourNovaPage {
  protected readonly modal = inject(ImageModal);
}
