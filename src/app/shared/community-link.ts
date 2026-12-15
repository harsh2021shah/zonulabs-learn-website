import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteConfig } from '../../site.config';

/** The main call to action. Falls back to the contact form until the community link is set. */
@Component({
  selector: 'app-community-link',
  imports: [RouterLink],
  template: `
    @if (url) {
      <a [href]="url" [class]="variant()">Join the community</a>
    } @else {
      <a routerLink="/contact" [queryParams]="{ topic: 'community' }" [class]="variant()">Ask to join</a>
    }
  `,
})
export class CommunityLink {
  readonly variant = input('btn-thirteen');
  protected readonly url = siteConfig.communityUrl;
}
