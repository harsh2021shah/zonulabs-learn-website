import { Component } from '@angular/core';
import { CommunityLink } from './community-link';

@Component({
  selector: 'app-cta-banner',
  imports: [CommunityLink],
  template: `
    <section class="fancy-banner-five position-relative z-1 mt-150 lg-mt-80">
      <div class="wrapper position-relative z-1 pt-110 lg-pt-80 pb-120 lg-pb-80">
        <div class="container">
          <div class="row">
            <div class="col-xl-10 col-lg-9 m-auto text-center">
              <div class="title-eight">
                <h2 class="text-white">Bring your idea. Let’s <span>build</span> it.</h2>
              </div>
              <p class="text-white fs-28 font-manrope mt-30 mb-55">
                The community is where you learn, ask questions and show your work.
              </p>
              <app-community-link />
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class CtaBanner {}
