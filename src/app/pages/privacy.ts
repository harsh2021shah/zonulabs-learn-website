import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageBanner } from '../shared/page-banner';

@Component({
  selector: 'app-privacy',
  imports: [PageBanner, RouterLink],
  template: `
    <app-page-banner lead="Your" accent="privacy" crumb="Privacy" />
    <section class="mt-130 lg-mt-80">
      <div class="container">
        <div class="row">
          <div class="col-xl-8 m-auto privacy-text">
            <h2>What you send us</h2>
            <p>
              The contact form asks for your name, email address, a topic and a message. We use them to reply to you.
            </p>
            <h2>Who handles it</h2>
            <p>
              The form is delivered by <a href="https://web3forms.com">Web3Forms</a>, which passes your message on to us.
              This website is hosted on GitHub Pages, and GitHub may log visitor IP addresses for security.
            </p>
            <h2>Cookies and tracking</h2>
            <p>This website does not set cookies or use analytics.</p>
            <h2>Other websites</h2>
            <p>Our projects and community platform are separate websites with their own privacy terms.</p>
            <h2>Questions</h2>
            <p>To ask about your details or have them deleted, <a routerLink="/contact">send us a message</a>.</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Privacy {}
