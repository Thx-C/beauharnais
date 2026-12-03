import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-mimile-page',
  templateUrl: './mimile.html',
})
export class EnWikiCourMimilePage {
  protected readonly modal = inject(ImageModal);
}
