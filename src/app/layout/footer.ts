import { Component, inject } from '@angular/core';
import { Language } from '../core/language';

@Component({
  selector: 'app-footer',
  host: { style: 'display: contents' },
  template: `
    <div class="footer-content">
      <a class="footer-logo-section" href="https://beauharnais.fr">
        <div class="footer-logo">
          <img src="/imgs/logo.png" [alt]="lang.t('Blason de la Famille', 'Family Crest')" />
        </div>
        <div class="footer-title">{{ lang.t('Maison Beauharnais', 'House of the Beauharnais') }}</div>
      </a>
      <div class="footer-links">
        <a
          href="https://discord.com/invite/fBgqEFQqp9"
          class="footer-link"
          id="footer-discord-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/imgs/logos/discord-icon.svg" alt="Discord" width="20" height="20" style="vertical-align: middle" />
          Discord
        </a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>
        &copy; 2026
        {{ lang.t('Maison Beauharnais - Tous droits réservés', 'House of the Beauharnais - All rights reserved') }}
      </p>
    </div>
  `,
})
export class Footer {
  protected readonly lang = inject(Language);
}
