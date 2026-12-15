import { Component } from '@angular/core';

/** Decorative product board for the hero, drawn as SVG so it stays sharp and needs no image file. */
@Component({
  selector: 'app-hero-board',
  template: `
    <svg viewBox="0 0 760 520" aria-hidden="true" class="w-100 d-block">
      <g stroke="#F51AC5" stroke-width="4" stroke-linecap="round">
        <path d="M14 40 L34 52" /><path d="M30 8 L44 32" /><path d="M62 2 L62 26" />
      </g>
      <rect x="48" y="44" width="780" height="450" rx="30" fill="#fff" stroke="#4b484b" stroke-width="8" />
      <path d="M250 48 V490 M250 112 H760" stroke="#e8e8e8" stroke-width="2" />
      <circle cx="92" cy="86" r="15" fill="#171417" />
      <text x="86" y="92" fill="#FFD542" font-size="16" font-weight="700">Z</text>
      <text x="118" y="93" font-size="19" font-weight="700">My product</text>
      <text x="278" y="90" font-size="20" font-weight="500">From idea to launch</text>
      <g font-size="17">
        @for (item of sidebar; track item.label; let i = $index) {
          <circle cx="90" [attr.cy]="158 + i * 46" r="6" [attr.fill]="item.color" />
          <text x="112" [attr.y]="164 + i * 46">{{ item.label }}</text>
        }
      </g>
      <g font-size="15" fill="#8a8a8a">
        @for (step of steps; track step; let i = $index) {
          <text [attr.x]="290 + i * 120" y="146">{{ step }}</text>
          <path [attr.d]="'M' + (275 + i * 120) + ' 165 V490'" stroke="#f0f0f0" stroke-width="2" />
        }
      </g>
      @for (bar of bars; track bar.label) {
        <g [attr.transform]="'translate(' + bar.x + ' ' + bar.y + ')'">
          <rect [attr.width]="bar.w" height="46" rx="23" [attr.fill]="bar.color" />
          <circle cx="25" cy="23" r="12" fill="#171417" />
          <path d="M19 23 l4 4 l8 -8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
          <text x="48" y="29" font-size="17" font-weight="500">{{ bar.label }}</text>
        </g>
      }
    </svg>
  `,
})
export class HeroBoard {
  protected readonly steps = ['Step 1', 'Step 2', 'Step 3', 'Step 4'];
  protected readonly sidebar = [
    { label: 'Idea', color: '#FFD542' },
    { label: 'First version', color: '#00DBE4' },
    { label: 'Feedback', color: '#D3A7FF' },
    { label: 'Launch', color: '#EF62E9' },
  ];
  protected readonly bars = [
    { label: 'Pick a problem', x: 285, y: 184, w: 210, color: '#FFD542' },
    { label: 'Build a first version', x: 370, y: 256, w: 260, color: '#00DBE4' },
    { label: 'Test it with people', x: 480, y: 328, w: 250, color: '#D3A7FF' },
    { label: 'Launch', x: 590, y: 400, w: 150, color: '#EF62E9' },
  ];
}
