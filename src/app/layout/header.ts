import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommunityLink } from '../shared/community-link';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommunityLink],
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'menuOpen.set(false)',
  },
  template: `
    <header class="theme-main-menu menu-style-six white-vr sticky-menu menu-overlay" [class.fixed]="scrolled()">
      <div class="inner-content gap-one">
        <div class="top-header position-relative">
          <div class="d-flex align-items-center justify-content-between">
            <div class="logo order-lg-0">
              <a routerLink="/" class="wordmark">ZonuLabs <span>learn</span></a>
            </div>
            <div class="right-widget ms-auto ms-lg-0 me-3 me-lg-0 order-lg-3 d-none d-md-block">
              <app-community-link />
            </div>
            <nav class="navbar navbar-expand-lg p0 order-lg-2 ms-lg-5" aria-label="Main">
              <button class="navbar-toggler d-block d-lg-none" type="button" aria-label="Menu"
                aria-controls="main-nav" [attr.aria-expanded]="menuOpen()" (click)="menuOpen.set(!menuOpen())">
                <span></span>
              </button>
              <div class="collapse navbar-collapse" id="main-nav" [class.show]="menuOpen()">
                <ul class="navbar-nav align-items-lg-center">
                  <li class="d-block d-lg-none">
                    <div class="logo">
                      <a routerLink="/" class="wordmark" (click)="menuOpen.set(false)">ZonuLabs <span>learn</span></a>
                    </div>
                  </li>
                  @for (link of links; track link.label) {
                    <li class="nav-item">
                      <a class="nav-link" [routerLink]="link.path" [fragment]="link.fragment"
                        routerLinkActive="active" ariaCurrentWhenActive="page"
                        [routerLinkActiveOptions]="activeOptions" (click)="menuOpen.set(false)">{{ link.label }}</a>
                    </li>
                  }
                  <li class="d-md-none ps-3 pe-3 mt-20" (click)="menuOpen.set(false)"><app-community-link /></li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeOptions = {
    paths: 'exact', queryParams: 'ignored', fragment: 'exact', matrixParams: 'ignored',
  } as const;
  protected readonly links: { label: string; path: string; fragment?: string }[] = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'FAQ', path: '/', fragment: 'faq' },
    { label: 'Contact', path: '/contact' },
  ];

  protected onScroll() {
    this.scrolled.set(window.scrollY > 100);
  }
}
