import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-yaking-page',
  templateUrl: './yaking.html',
})
export class EnWikiCourYakingPage {
  protected readonly modal = inject(ImageModal);
}
