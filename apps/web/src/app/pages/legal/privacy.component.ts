import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForward, mail } from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [IonContent, IonIcon, RouterLink, MarketingHeaderComponent, MarketingFooterComponent],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
          <p>How Teleconsult Hub collects, uses and protects your personal and medical data.</p>
        </div>
      </section>

      <section class="section">
        <div class="page-container">
          <div class="prose">
            <p><strong>Last Updated:</strong> December 23, 2026</p>

            <h2>1. Introduction</h2>
            <p>Teleconsult Hub is committed to protecting your privacy and ensuring the security of your personal and medical data. This Privacy Policy explains how we collect, use, and protect your information in compliance with the Digital Personal Data Protection Act (DPDP), 2023.</p>

            <h2>2. Data We Collect</h2>
            <p>We collect the following types of data:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, email, phone number, address</li>
              <li><strong>Medical Information:</strong> Consultation records, prescriptions, medical history</li>
              <li><strong>Professional Information:</strong> For doctors: MBBS registration details, qualifications</li>
              <li><strong>Financial Information:</strong> Payment details (processed securely via payment gateways)</li>
              <li><strong>Usage Data:</strong> Platform usage patterns, logs, and analytics</li>
            </ul>

            <h2>3. Legal Basis for Processing</h2>
            <p>We process your data based on:</p>
            <ul>
              <li>Your explicit consent</li>
              <li>Contractual necessity for service provision</li>
              <li>Legal obligations (medical record retention)</li>
              <li>Legitimate interests (platform security, fraud prevention)</li>
            </ul>

            <h2>4. Data Sharing</h2>
            <p><strong>Zero Ad-Sharing Policy:</strong> We do not share your data with advertisers or third parties for advertising purposes.</p>
            <p>We may share data with:</p>
            <ul>
              <li>Doctors and clinics for consultation purposes (with your consent)</li>
              <li>Payment processors (Razorpay, Cashfree) for transaction processing</li>
              <li>Regulatory authorities when required by law</li>
              <li>Service providers who assist in platform operations (under strict data processing agreements)</li>
            </ul>

            <h2>5. Third-Party AI Consent</h2>
            <p>Our platform uses AI services for:</p>
            <ul>
              <li>Patient data extraction from documents</li>
              <li>MBBS registration verification via RPACPC API</li>
              <li>Consultation workflow automation</li>
            </ul>
            <p>By using our platform, you consent to the use of these AI services for the purposes described above. You may withdraw this consent at any time through your account settings, though this may affect certain platform features.</p>

            <h2>6. Data Security</h2>
            <p>We implement industry-standard security measures including:</p>
            <ul>
              <li>End-to-end encryption for video consultations</li>
              <li>Argon2id password hashing</li>
              <li>Multi-factor authentication for sensitive operations</li>
              <li>Regular security audits and penetration testing</li>
              <li>Secure data storage with access controls</li>
            </ul>

            <h2>7. Data Retention</h2>
            <p>We retain data as follows:</p>
            <ul>
              <li><strong>Medical Records:</strong> Retained for the period required by applicable law (typically 3-5 years for consultation records, longer for surgical/serious cases)</li>
              <li><strong>Financial Records:</strong> Retained for 7 years as per tax regulations</li>
              <li><strong>Account Data:</strong> Retained until account deletion request is processed</li>
              <li><strong>Analytics Data:</strong> Retained for 24 months unless used for security purposes</li>
            </ul>

            <h2>8. Your Rights</h2>
            <p>Under the DPDP, you have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Erasure of your data (right to be forgotten)</li>
              <li>Data portability</li>
              <li>Withdraw consent</li>
              <li>Object to processing</li>
            </ul>

            <h2>9. DPDP Grievance Officer</h2>
            <p>If you have any concerns about our data processing practices, please contact our Grievance Officer:</p>
            <ul>
              <li><strong>Name:</strong> [Designated Grievance Officer Name]</li>
              <li><strong>Email:</strong> dpdp.grievance@teleconsult-hub.com</li>
              <li><strong>Address:</strong> [Office Address], Mumbai, Maharashtra, India</li>
              <li><strong>Response Time:</strong> We will acknowledge your grievance within 48 hours and resolve it within 30 days</li>
            </ul>

            <h2>10. International Data Transfers</h2>
            <p>Your data is primarily stored within India. Any international transfers comply with DPDP requirements and are only made to jurisdictions with adequate data protection laws or with appropriate safeguards.</p>

            <h2>11. Children's Privacy</h2>
            <p>Our platform is not intended for children under 18. We do not knowingly collect data from minors.</p>

            <h2>12. Changes to This Policy</h2>
            <p>We will notify you of material changes to this Privacy Policy via email or platform notification. Continued use of the platform after such changes constitutes acceptance.</p>
          </div>
        </div>
      </section>

      <!-- Contact CTA -->
      <section class="section section-alt">
        <div class="page-container contact-note">
          <div class="feature-icon contact-icon"><ion-icon name="mail"></ion-icon></div>
          <div>
            <h2 class="contact-title">Questions about your data?</h2>
            <p class="contact-text">Reach our team or the DPDP Grievance Officer at any time.</p>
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
export class PrivacyComponent {
  constructor() {
    addIcons({ arrowForward, mail });
  }
}
