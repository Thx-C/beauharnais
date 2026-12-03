import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cabinet-page',
  imports: [RouterLink],
  templateUrl: './cabinet.html',
  styles: `
    /* Page Cabinet uniquement : l'image reprend le rayon du fond */
    .member-image { overflow: hidden; }
    .member-image img { display: block; border-radius: inherit; }
  `,
})
export class CabinetPage {}
