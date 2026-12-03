import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-dubonar-page',
  templateUrl: './dubonar.html',
})
export class WikiCDubonarPage {
  protected readonly modal = inject(ImageModal);
}
