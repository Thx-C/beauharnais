import { Component, inject } from '@angular/core';
import { ImageModal } from '../../core/image-modal';

@Component({
  selector: 'app-wiki-blueyes-page',
  templateUrl: './blueyes.html',
})
export class WikiBlueyesPage {
  protected readonly modal = inject(ImageModal);
}
