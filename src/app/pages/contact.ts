import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { siteConfig } from '../../site.config';
import { PageBanner } from '../shared/page-banner';

const topics = {
  question: 'General question',
  community: 'Join the community',
  support: 'Support',
  other: 'Something else',
};
type Topic = keyof typeof topics;

@Component({
  selector: 'app-contact',
  imports: [PageBanner, ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
})
export class Contact {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);

  protected readonly topics = Object.entries(topics);
  protected readonly connected = !!siteConfig.web3formsKey;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly showErrors = signal(false);

  protected readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    topic: ['question' as Topic],
    message: ['', Validators.required],
    botcheck: [false],
  });

  constructor() {
    // Pages are prerendered without a query string, so read it once in the browser.
    afterNextRender(() => {
      const topic = this.route.snapshot.queryParamMap.get('topic');
      if (topic && topic in topics) this.form.patchValue({ topic: topic as Topic });
    });
  }

  protected invalid(field: 'name' | 'email' | 'message') {
    return this.showErrors() && this.form.controls[field].invalid;
  }

  protected async send() {
    if (this.status() === 'sending' || !this.connected) return;
    this.showErrors.set(true);
    if (this.form.invalid) {
      const first = (['name', 'email', 'message'] as const).find((field) => this.form.controls[field].invalid);
      if (first) this.document.getElementById(first)?.focus();
      return;
    }

    this.status.set('sending');
    const { name, email, topic, message, botcheck } = this.form.getRawValue();
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: siteConfig.web3formsKey,
          subject: `${siteConfig.name}: ${topics[topic]}`,
          from_name: siteConfig.name,
          name,
          email,
          topic: topics[topic],
          message,
          botcheck,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      this.form.reset();
      this.showErrors.set(false);
      this.status.set('sent');
    } catch {
      this.status.set('failed');
    }
  }
}
