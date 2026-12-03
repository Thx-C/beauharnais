import { Component } from '@angular/core';
import { EXTERNAL_LINKS, ExternalLink } from '../core/external-links';

@Component({
  selector: 'app-links-page',
  templateUrl: './links.html',
})
export class LinksPage {
  protected open(platform: ExternalLink): void {
    const url = EXTERNAL_LINKS[platform];
    if (url) window.open(url, '_blank', 'noopener');
  }
}
