import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-dylan-page',
  templateUrl: './dylan.html',
})
export class WikiCDylanPage {
  protected readonly modal = inject(ImageModal);
}
