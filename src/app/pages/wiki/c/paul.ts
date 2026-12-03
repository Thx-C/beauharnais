import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-paul-page',
  templateUrl: './paul.html',
})
export class WikiCPaulPage {
  protected readonly modal = inject(ImageModal);
}
