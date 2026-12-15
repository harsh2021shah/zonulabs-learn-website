import { Component, computed, input } from '@angular/core';

const paths = {
  check: 'M4 12.5l5 5L20 6.5',
  up: 'M12 19V5m-6 6l6-6 6 6',
  out: 'M7 17L17 7M8 7h9v9',
};

@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path [attr.d]="path()" />
    </svg>
  `,
  host: { class: 'd-inline-flex' },
})
export class Icon {
  readonly name = input.required<keyof typeof paths>();
  protected readonly path = computed(() => paths[this.name()]);
}
