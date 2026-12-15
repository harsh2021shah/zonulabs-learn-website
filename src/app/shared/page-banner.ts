import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-banner',
  imports: [RouterLink],
  template: `
    <div class="inner-banner-three z-1 position-relative">
      <div class="wrapper text-center position-relative z-1 pt-200 xl-pt-150 pb-120 xl-pb-100 lg-pb-80">
        <div class="container">
          <h1 class="banner-heading">{{ lead() }} <span>{{ accent() }}</span></h1>
          <ul class="style-none d-flex align-items-center justify-content-center">
            <li><a routerLink="/">Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{{ crumb() }}</li>
          </ul>
        </div>
      </div>
    </div>
  `,
})
export class PageBanner {
  readonly lead = input.required<string>();
  readonly accent = input.required<string>();
  readonly crumb = input.required<string>();
}
