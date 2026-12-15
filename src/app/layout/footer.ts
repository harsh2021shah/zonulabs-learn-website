import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteConfig } from '../../site.config';
import { CommunityLink } from '../shared/community-link';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CommunityLink, Icon],
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <footer class="footer-three">
      <div class="container">
        <div class="row">
          <div class="col-xxl-5 col-lg-5 me-auto">
            <div class="footer-intro mb-30 me-xxl-5 pe-xxl-4">
              <h2 class="footer-heading mb-30">Learn it by building it.</h2>
              <app-community-link variant="btn-fifteen" />
            </div>
          </div>
          <div class="col-lg-2 col-6">
            <ul class="footer-nav-link style-none mb-40">
              <li><a routerLink="/projects">Projects</a></li>
              <li><a routerLink="/about">About</a></li>
              <li><a routerLink="/" fragment="faq">FAQ</a></li>
              <li><a routerLink="/contact">Contact</a></li>
            </ul>
          </div>
          <div class="col-lg-3 col-6">
            <ul class="footer-nav-link style-none mb-40">
              <li><a [href]="config.labsUrl">ZonuLabs <app-icon name="out" /></a></li>
              <li><a [href]="config.linkedinUrl">LinkedIn <app-icon name="out" /></a></li>
              <li><a [href]="config.behanceUrl">Behance <app-icon name="out" /></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="container">
        <div class="bottom-footer">
          <div class="d-md-flex align-items-center justify-content-between">
            <ul class="style-none d-flex justify-content-center sm-mb-20">
              <li><a routerLink="/privacy">Privacy</a></li>
            </ul>
            <p class="copyright-text text-center m0">© {{ year }} ZonuLabs. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
    @if (showTop()) {
      <button class="scroll-top" type="button" aria-label="Back to top" (click)="toTop()"><app-icon name="up" /></button>
    }
  `,
})
export class Footer {
  protected readonly config = siteConfig;
  protected readonly year = new Date().getFullYear();
  protected readonly showTop = signal(false);

  protected onScroll() {
    this.showTop.set(window.scrollY > 600);
  }

  protected toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
