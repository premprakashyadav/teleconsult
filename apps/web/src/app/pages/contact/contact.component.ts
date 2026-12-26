import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonToast, IonIcon } from '@ionic/angular';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { addIcons } from 'ionicons';
import { mail, call, location, helpCircle, checkmarkCircle } from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule, IonContent, IonItem, IonLabel, IonInput, IonTextarea,
    IonButton, IonToast, IonIcon, ReactiveFormsModule,
    MarketingHeaderComponent, MarketingFooterComponent
  ],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">Contact Us</span>
          <h1>We'd love to hear from you</h1>
          <p>
            Questions about clinic onboarding, doctor verification, payments or technical support —
            our team is here to help.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="page-container">
          <div class="contact-grid">
            <!-- Form card -->
            <div class="contact-form-card">
              <h2 class="card-title">Send us a message</h2>
              <p class="card-sub">Fill out the form and we'll get back to you as soon as possible.</p>
              <form [formGroup]="contactForm" (ngSubmit)="submit()">
                <ion-item>
                  <ion-label position="floating">Name</ion-label>
                  <ion-input type="text" formControlName="name"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Email</ion-label>
                  <ion-input type="email" formControlName="email"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Subject</ion-label>
                  <ion-input type="text" formControlName="subject"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Message</ion-label>
                  <ion-textarea rows="5" formControlName="message"></ion-textarea>
                </ion-item>
                <ion-button type="submit" [disabled]="contactForm.invalid" expand="block">
                  Send Message
                </ion-button>
              </form>
            </div>

            <!-- Info card -->
            <div class="contact-info-col">
              <div class="info-card">
                <h3 class="info-title">Contact Information</h3>
                <div class="info-line">
                  <span class="info-icon"><ion-icon name="mail"></ion-icon></span>
                  <div>
                    <div class="info-label">Email</div>
                    <a class="info-value" href="mailto:support@teleconsult-hub.com">support&#64;teleconsult-hub.com</a>
                  </div>
                </div>
                <div class="info-line">
                  <span class="info-icon"><ion-icon name="call"></ion-icon></span>
                  <div>
                    <div class="info-label">Phone</div>
                    <span class="info-value">+91 1800-XXX-XXXX</span>
                  </div>
                </div>
                <div class="info-line">
                  <span class="info-icon"><ion-icon name="location"></ion-icon></span>
                  <div>
                    <div class="info-label">Address</div>
                    <span class="info-value">Mumbai, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              <div class="info-card">
                <h3 class="info-title">What we help with</h3>
                <ul class="help-list">
                  <li><ion-icon name="checkmark-circle"></ion-icon> Clinic onboarding and wallet setup</li>
                  <li><ion-icon name="checkmark-circle"></ion-icon> Doctor verification and RPACPC queries</li>
                  <li><ion-icon name="checkmark-circle"></ion-icon> Payment, payout and escrow questions</li>
                  <li><ion-icon name="checkmark-circle"></ion-icon> Technical support for consultations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ion-toast [isOpen]="showToast" message="Message sent successfully!" duration="3000" (didDismiss)="showToast = false"></ion-toast>

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .contact-grid {
      display: grid;
      grid-template-columns: 55fr 45fr;
      gap: 32px;
      align-items: start;
    }
    @media (max-width: 900px) {
      .contact-grid { grid-template-columns: 1fr; }
    }
    .contact-form-card,
    .info-card {
      padding: 32px 28px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
    }
    @media (prefers-color-scheme: dark) {
      .contact-form-card, .info-card { background: var(--ion-color-dark); }
    }
    .contact-info-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .card-title {
      font-size: 1.35rem;
      margin: 0 0 8px;
    }
    .card-sub {
      color: var(--brand-muted);
      margin: 0 0 24px;
      font-size: 0.95rem;
      line-height: 1.6;
    }
    form {
      margin-top: 8px;
    }
    ion-item {
      --background: transparent;
      --border-color: var(--brand-border);
      margin-bottom: 8px;
      border-radius: 10px;
    }
    .info-title {
      font-size: 1.05rem;
      margin: 0 0 20px;
    }
    .info-line {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 12px 0;
      border-bottom: 1px solid var(--brand-border);
    }
    .info-line:last-child { border-bottom: none; }
    .info-icon {
      width: 40px;
      height: 40px;
      min-width: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
      font-size: 20px;
    }
    .info-label {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--brand-muted);
      font-weight: 600;
    }
    .info-value {
      color: var(--brand-ink);
      font-weight: 600;
      font-size: 0.98rem;
      text-decoration: none;
    }
    a.info-value:hover { color: var(--ion-color-primary); }
    .help-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .help-list li {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--brand-muted);
      font-size: 0.92rem;
      padding: 8px 0;
    }
    .help-list ion-icon {
      color: var(--ion-color-success);
      font-size: 18px;
      min-width: 18px;
    }
  `]
})
export class ContactComponent {
  contactForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    subject: new FormControl('', [Validators.required]),
    message: new FormControl('', [Validators.required, Validators.minLength(10)])
  });
  showToast = false;

  constructor() {
    addIcons({ mail, call, location, helpCircle, checkmarkCircle });
  }

  submit() {
    if (this.contactForm.valid) {
      console.log('Form submitted:', this.contactForm.value);
      this.showToast = true;
      this.contactForm.reset();
    }
  }
}
