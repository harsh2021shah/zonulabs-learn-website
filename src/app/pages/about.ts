import { Component } from '@angular/core';
import { siteConfig } from '../../site.config';
import { CtaBanner } from '../shared/cta-banner';
import { PageBanner } from '../shared/page-banner';

@Component({
  selector: 'app-about',
  imports: [PageBanner, CtaBanner],
  template: `
    <app-page-banner lead="Meet" accent="Harsh" crumb="About" />

    <section class="mt-150 lg-mt-80">
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <div class="title-four"><h2 class="fw-bold">Part marketer, part builder.</h2></div>
          </div>
          <div class="col-lg-6">
            <div class="ps-xxl-5 md-mt-30 about-text">
              <p class="fs-24 text-dark">
                Harsh Shah is based in Mumbai and has worked in digital marketing since 2021, with agencies, coaching
                businesses and healthcare companies.
              </p>
              <p class="fs-24">
                The work also covers websites, customer systems, automation and AI agents. It is about cutting repeat
                work and helping marketing and technical teams work together.
              </p>
              <p class="fs-24">
                ZonuLabs Learn brings those skills together to help you make a product of your own.
              </p>
              <div class="d-flex flex-wrap gap-3 mt-40">
                <a [href]="config.linkedinUrl" class="btn-eleven">LinkedIn</a>
                <a [href]="config.behanceUrl" class="btn-fifteen">Design portfolio</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="block-feature-sixteen mt-150 lg-mt-80">
      <div class="container">
        <div class="title-four text-center mb-40">
          <div class="text-uppercase mb-10">Experience</div>
          <h2 class="fw-bold">What Harsh brings</h2>
        </div>
        <div class="row">
          @for (skill of skills; track skill.title) {
            <div class="col-lg-6 d-flex">
              <div class="feature-block w-100 mt-30" [style.background]="skill.color">
                <h3>{{ skill.title }}</h3>
                <ul class="style-none list-item mt-40 md-mt-20">
                  @for (item of skill.items; track item) { <li>{{ item }}</li> }
                </ul>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="mt-150 lg-mt-80">
      <div class="container">
        <div class="row">
          <div class="col-lg-5">
            <div class="title-four"><h2 class="fw-bold">Study & certificates</h2></div>
          </div>
          <div class="col-lg-7">
            <ul class="plain-list style-none md-mt-30">
              <li>MBA studies in Marketing and Product Management <span>Bharati Vidyapeeth University</span></li>
              <li>Bachelor of Science in Physics <span>Mumbai University</span></li>
              <li>Google Analytics Individual Qualification <span>Google</span></li>
              <li>Google Ads Search Certification <span>Google</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <app-cta-banner />
  `,
})
export class About {
  protected readonly config = siteConfig;
  protected readonly skills = [
    {
      title: 'AI & automation',
      color: '#FFEB80',
      items: ['AI agents for customer support', 'Workflows in n8n, Zapier and Make', 'Reporting and spreadsheet automation'],
    },
    {
      title: 'Websites',
      color: '#76FFCE',
      items: ['WordPress, Shopify and GoHighLevel', 'Landing pages and funnels', 'JavaScript, Python, HTML and Bootstrap'],
    },
    {
      title: 'Marketing',
      color: '#FF90ED',
      items: ['SEO and content planning', 'Email and social media', 'Lead generation and paid ads'],
    },
    {
      title: 'Getting work done',
      color: '#D3A7FF',
      items: ['Project management', 'Clear process documents', 'Graphic design, video and motion graphics'],
    },
  ];
}
