import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { faqs } from '../../content';

@Component({
  selector: 'app-faq',
  imports: [RouterLink],
  template: `
    <section id="faq" class="faq-section-three position-relative mt-150 lg-mt-80">
      <div class="container">
        <div class="row">
          <div class="col-lg-5">
            <div class="title-four">
              <div class="text-uppercase mb-10">FAQ</div>
              <h2 class="fw-bold">Questions & answers</h2>
            </div>
            <p class="fs-22 text-dark pe-xxl-5 mt-40 md-mt-10 mb-40">
              Can’t find what you need here? Send us a message.
            </p>
            <a routerLink="/contact" class="btn-eleven">Contact us</a>
          </div>
          <div class="col-lg-7">
            <div class="accordion accordion-style-two p0 shadow-none ms-xxl-4 me-xxl-4">
              @for (faq of faqs; track faq.question; let i = $index) {
                <div class="accordion-item">
                  <h3 class="accordion-header">
                    <button class="accordion-button" type="button" [class.collapsed]="open() !== i"
                      [attr.aria-expanded]="open() === i" [attr.aria-controls]="'faq-' + i"
                      (click)="open.set(open() === i ? -1 : i)">
                      {{ faq.question }}
                    </button>
                  </h3>
                  <div [id]="'faq-' + i" class="accordion-collapse collapse" [class.show]="open() === i">
                    <div class="accordion-body"><p class="fs-22">{{ faq.answer }}</p></div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Faq {
  protected readonly faqs = faqs;
  protected readonly open = signal(0);
}
