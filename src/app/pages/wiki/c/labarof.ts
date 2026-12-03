import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-labarof-page',
  templateUrl: './labarof.html',
})
export class WikiCLabarofPage {
  protected readonly modal = inject(ImageModal);
}
