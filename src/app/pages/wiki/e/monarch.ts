import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../core/image-modal';

@Component({
  selector: 'app-wiki-e-monarch-page',
  templateUrl: './monarch.html',
})
export class WikiEMonarchPage {
  protected readonly modal = inject(ImageModal);
}
