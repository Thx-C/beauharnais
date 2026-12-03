import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-anisco-page',
  templateUrl: './anisco.html',
})
export class WikiCAniscoPage {
  protected readonly modal = inject(ImageModal);
}
