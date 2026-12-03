import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-z-p-page',
  templateUrl: './z_p.html',
})
export class EnWikiCourZPPage {
  protected readonly modal = inject(ImageModal);
}
