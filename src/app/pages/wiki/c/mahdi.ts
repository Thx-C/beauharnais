import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-mahdi-page',
  templateUrl: './mahdi.html',
})
export class WikiCMahdiPage {
  protected readonly modal = inject(ImageModal);
}
