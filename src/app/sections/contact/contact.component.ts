import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  email = 'danielsancheze27@gmail.com';

  /** Abre Gmail con el correo ya redactado y el destinatario precargado. */
  get gmailComposeUrl(): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.email}`;
  }

  /** Respaldo para quien no use Gmail: abre el cliente de correo del sistema. */
  get mailtoUrl(): string {
    return `mailto:${this.email}`;
  }
}
