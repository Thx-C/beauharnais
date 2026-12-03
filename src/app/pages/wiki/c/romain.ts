import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-c-romain-page',
  templateUrl: './romain.html',
})
export class WikiCRomainPage {
  protected readonly modal = inject(ImageModal);
}
