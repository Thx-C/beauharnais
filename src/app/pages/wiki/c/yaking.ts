import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-yaking-page',
  templateUrl: './yaking.html',
})
export class WikiCYakingPage {
  protected readonly modal = inject(ImageModal);
}
