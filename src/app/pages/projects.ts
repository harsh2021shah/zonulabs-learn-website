import { Component } from '@angular/core';
import { projects } from '../../content';
import { CtaBanner } from '../shared/cta-banner';
import { Icon } from '../shared/icon';
import { PageBanner } from '../shared/page-banner';

@Component({
  selector: 'app-projects',
  imports: [PageBanner, CtaBanner, Icon],
  template: `
    <app-page-banner lead="Our" accent="projects" crumb="Projects" />
    <section class="block-feature-sixteen pt-130 lg-pt-80">
      <div class="container">
        <div class="row">
          <div class="col-xl-10 m-auto">
            <div class="title-four text-center mb-40">
              <h2 class="fw-bold">Every product has something to teach.</h2>
            </div>
          </div>
        </div>
        <div class="row">
          @for (project of projects; track project.name; let last = $last) {
            <div class="d-flex" [class]="last ? 'col-12' : 'col-lg-6'">
              <article class="feature-block project w-100 mt-30" [style.background]="project.color">
                <div class="status">{{ project.status }}</div>
                <h3>{{ project.name }}</h3>
                <p class="fs-22 text-dark">{{ project.summary }}</p>
                @if (project.lesson) {
                  <p class="fs-22 text-dark"><strong>What it teaches:</strong> {{ project.lesson }}</p>
                }
                @if (project.url) {
                  <a class="visit" [href]="project.url">Visit {{ project.name }} <app-icon name="out" /></a>
                }
              </article>
            </div>
          }
        </div>
      </div>
    </section>
    <app-cta-banner />
  `,
})
export class Projects {
  protected readonly projects = projects;
}
