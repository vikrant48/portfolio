import { Injectable } from '@angular/core';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly formspreeUrl = 'https://formspree.io/f/xzzvwndg';

  /** Posts the contact form to Formspree. Resolves true on success. */
  async submitMessage(data: ContactMessage): Promise<boolean> {
    const body = new FormData();
    body.append('name', data.name);
    body.append('email', data.email);
    body.append('message', data.message);
    body.append('source', 'Portfolio');

    try {
      const res = await fetch(this.formspreeUrl, { method: 'POST', body, headers: { Accept: 'application/json' } });
      return res.ok;
    } catch {
      return false;
    }
  }
}
