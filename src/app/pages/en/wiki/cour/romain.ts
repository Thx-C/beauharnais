import { Component, inject } from '@angular/core';
import { ImageModal } from '../../../../core/image-modal';

@Component({
  selector: 'app-en-wiki-cour-romain-page',
  templateUrl: './romain.html',
})
export class EnWikiCourRomainPage {
  protected readonly modal = inject(ImageModal);
}
