import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForward, mail } from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [IonContent, IonIcon, RouterLink, MarketingHeaderComponent, MarketingFooterComponent],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">Legal</span>
          <h1>Terms & Conditions</h1>
          <p>The terms that govern your use of Teleconsult Hub.</p>
        </div>
      </section>

      <section class="section">
        <div class="page-container">
          <div class="prose">
            <p><strong>Last Updated:</strong> December 23, 2026</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using Teleconsult Hub, you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our platform.</p>

            <h2>2. Eligibility</h2>
            <p>To use our platform, you must:</p>
            <ul>
              <li>Be at least 18 years of age</li>
              <li>Have the legal capacity to enter into contracts</li>
              <li>For doctors: possess valid MBBS registration verified through RPACPC</li>
              <li>For clinics: be a registered healthcare facility in India</li>
            </ul>

            <h2>3. User Accounts</h2>
            <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.</p>

            <h2>4. Medical Consultations</h2>
            <p>Teleconsult Hub facilitates connections between clinics and doctors. We do not provide medical advice directly. All medical consultations are conducted by licensed healthcare professionals.</p>

            <h2>5. Payment Terms</h2>
            <p>Payments are processed through Razorpay Route and Cashfree Easy Split. Clinics maintain prepaid wallets, and doctors receive payouts to verified accounts. All transactions are subject to our payment terms and conditions.</p>

            <h2>6. Data Protection</h2>
            <p>We comply with the Digital Personal Data Protection Act (DPDP). Your personal and medical data is processed in accordance with our Privacy Policy.</p>

            <h2>7. Intellectual Property</h2>
            <p>All content, trademarks, and intellectual property on Teleconsult Hub are owned by us or our licensors. Unauthorized use is prohibited.</p>

            <h2>8. Limitation of Liability</h2>
            <p>To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.</p>

            <h2>9. Termination</h2>
            <p>We reserve the right to suspend or terminate your account at any time for violation of these terms or for any other reason at our sole discretion.</p>

            <h2>10. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.</p>

            <h2>11. Account Deletion</h2>
            <p>You may request account deletion through our dedicated account deletion page. Medical records will be retained in accordance with statutory requirements.</p>

            <h2>12. Modifications</h2>
            <p>We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of modified terms.</p>
          </div>
        </div>
      </section>

      <!-- Contact CTA -->
      <section class="section section-alt">
        <div class="page-container contact-note">
          <div class="feature-icon contact-icon"><ion-icon name="mail"></ion-icon></div>
          <div>
            <h2 class="contact-title">Questions about these terms?</h2>
            <p class="contact-text">Our team is happy to clarify anything before you register.</p>
          </div>
          <a routerLink="/contact" class="contact-link">
            Contact Us <ion-icon name="arrow-forward"></ion-icon>
          </a>
        </div>
      </section>

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .contact-note {
      display: flex;
      align-items: center;
      gap: 24px;
      max-width: 900px;
      margin: 0 auto;
      padding: 32px 36px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
    }
    @media (prefers-color-scheme: dark) {
      .contact-note { background: var(--ion-color-dark); }
    }
    .contact-icon {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
      font-size: 26px;
      flex-shrink: 0;
    }
    .contact-note > div { flex: 1; }
    .contact-title {
      font-size: 1.15rem;
      margin: 0 0 6px;
    }
    .contact-text {
      color: var(--brand-muted);
      margin: 0;
      font-size: 0.95rem;
    }
    .contact-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--ion-color-primary);
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
    }
    @media (max-width: 640px) {
      .contact-note { flex-direction: column; text-align: center; }
    }
  `]
})
export class TermsComponent {
  constructor() {
    addIcons({ arrowForward, mail });
  }
}
