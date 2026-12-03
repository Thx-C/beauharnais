import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-sororo-page',
  templateUrl: './sororo.html',
})
export class WikiCSororoPage {
  protected readonly modal = inject(ImageModal);
}
