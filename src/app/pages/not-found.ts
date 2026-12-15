import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBanner } from '../shared/page-banner';

@Component({
  selector: 'app-not-found',
  imports: [PageBanner, RouterLink],
  template: `
    <app-page-banner lead="Page not" accent="found" crumb="404" />
    <section class="text-center mt-130 lg-mt-80">
      <div class="container">
        <p class="fs-28 font-manrope text-dark mb-40">This page does not exist, or it has moved.</p>
        <a routerLink="/" class="btn-eleven">Go to the home page</a>
      </div>
    </section>
  `,
})
export class NotFound {}
