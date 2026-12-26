import { Component } from '@angular/core';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  medical, documentText, videocam, shieldCheckmark, card, calendar,
  sparkles, wallet, checkmarkCircle, arrowForward, people, ribbon,
  hardwareChip
} from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, MarketingHeaderComponent, MarketingFooterComponent],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">Our Services</span>
          <h1>Everything your clinic needs to deliver specialist care</h1>
          <p>
            From a four-step dispatch workflow to escrow-protected payments and statutory-grade
            medical records — a complete platform for clinic-to-MBBS teleconsultation.
          </p>
        </div>
      </section>

      <!-- Service overview grid -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">Platform Services</span>
          <h2 class="section-title">Six integrated services, one platform</h2>
          <p class="section-subtitle">Each service is designed to work together end-to-end.</p>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="medical"></ion-icon></div>
              <h3>Clinic Dispatch System</h3>
              <p>4-step dispatch workflow: Intake → Doctors → Preview → Sent. AI-powered patient data extraction with zero-re-entry followup tracking.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="videocam"></ion-icon></div>
              <h3>HD Video Consultations</h3>
              <p>High-quality real-time video consultations powered by LiveKit. Server-locked presence ensures secure connections.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="sparkles"></ion-icon></div>
              <h3>AI-Powered Intake</h3>
              <p>Automatic patient data extraction from documents and structured intake for every consultation episode.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="shield-checkmark"></ion-icon></div>
              <h3>Doctor Verification</h3>
              <p>MBBS registration verification via RPACPC API. Consent-based checks with state medical council codes.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="wallet"></ion-icon></div>
              <h3>Payment Processing</h3>
              <p>Razorpay Route on-hold transfers, Cashfree Easy Split settlements, clinic prepaid wallets and verified doctor payouts.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="document-text"></ion-icon></div>
              <h3>Medical Records & Compliance</h3>
              <p>Secure consultation records with statutory retention, episode tracking and DPDP Act compliance.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Dispatch workflow -->
      <section class="section section-alt">
        <div class="page-container">
          <span class="section-eyebrow">Dispatch Workflow</span>
          <h2 class="section-title">Clinic Dispatch System — four steps, zero re-entry</h2>
          <p class="section-subtitle">
            Staff enter patient details once. The platform handles matching, pricing and delivery.
          </p>
          <div class="step-grid">
            <div class="step-item">
              <h3>Intake</h3>
              <p>Clinic staff enter patient details and symptoms. AI extracts and structures the intake data automatically.</p>
            </div>
            <div class="step-item">
              <h3>Doctors</h3>
              <p>Requests route to available, RPACPC-verified MBBS doctors matched by specialty and schedule.</p>
            </div>
            <div class="step-item">
              <h3>Preview</h3>
              <p>Clinic reviews the matched doctor, fee breakdown (initial vs follow-up) and confirms before sending.</p>
            </div>
            <div class="step-item">
              <h3>Sent</h3>
              <p>Idempotent Confirm & Send dispatches the consultation and holds payment in escrow until completion.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Video consultations -->
      <section class="section">
        <div class="page-container">
          <div class="split-layout">
            <div class="split-text">
              <span class="section-eyebrow">HD Video Consultations</span>
              <h2 class="split-title">LiveKit-powered, privacy-first video</h2>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Encrypted video rooms with server-locked presence</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Signed LiveKit webhooks — manual CONSULTING joins are rejected</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Automated connection timelines for every consultation</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Works on low bandwidth, ideal for Tier-2 and Tier-3 clinics</li>
              </ul>
            </div>
            <div class="split-card">
              <div class="feature-icon"><ion-icon name="videocam"></ion-icon></div>
              <h3>How presence is enforced</h3>
              <p>Doctors enter the CONSULTING state only through verified LiveKit webhook events — never through client-side requests — keeping every session auditable.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- AI Intake -->
      <section class="section section-alt">
        <div class="page-container">
          <div class="split-layout reverse">
            <div class="split-text">
              <span class="section-eyebrow">AI-Powered Intake</span>
              <h2 class="split-title">Less typing, fewer errors, faster dispatch</h2>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Patient documents parsed and structured automatically</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Follow-up episodes inherit prior context — no re-entry</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> AI consent is disclosed and withdrawable per DPDP</li>
              </ul>
            </div>
            <div class="split-card">
              <div class="feature-icon"><ion-icon name="sparkles"></ion-icon></div>
              <h3>AI with consent, by design</h3>
              <p>AI services are used for intake extraction and workflow automation only, with explicit user consent and full transparency per our Privacy Policy.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Verification -->
      <section class="section">
        <div class="page-container">
          <div class="split-layout">
            <div class="split-text">
              <span class="section-eyebrow">Doctor Verification</span>
              <h2 class="split-title">Every doctor verified against RPACPC</h2>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Live verification via the official RPACPC registry API</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Registration number, year and state medical council code checked</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Consent-based verification — doctors opt in explicitly</li>
              </ul>
            </div>
            <div class="split-card">
              <div class="feature-icon"><ion-icon name="shield-checkmark"></ion-icon></div>
              <h3>Why it matters</h3>
              <p>Clinic patients deserve doctors whose MBBS credentials are verified against the national registry — not just self-declared profiles.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Payments -->
      <section class="section section-alt">
        <div class="page-container">
          <div class="split-layout reverse">
            <div class="split-text">
              <span class="section-eyebrow">Payment Processing</span>
              <h2 class="split-title">Escrow-protected money movement</h2>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Razorpay Route on-hold transfers released only on prescription confirmation</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Cashfree Easy Split for scheduled or on-demand vendor settlement</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Clinic prepaid wallets with admin-audited escrow ledger</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Verified doctor payout accounts (UPI / savings / current)</li>
              </ul>
            </div>
            <div class="split-card">
              <div class="feature-icon"><ion-icon name="wallet"></ion-icon></div>
              <h3>Fair for everyone</h3>
              <p>Doctors are paid only when care is confirmed delivered. Clinics prepay into a wallet so dispatch never stalls on payment collection.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Records & compliance -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">Medical Records & Compliance</span>
          <h2 class="section-title">Statutory-grade record keeping</h2>
          <p class="section-subtitle">DPDP Act compliant with retention periods that match Indian medical regulations.</p>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="document-text"></ion-icon></div>
              <h3>Episode Tracking</h3>
              <p>Every consultation is an episode — initial or follow-up — with complete history for continuity of care.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="ribbon"></ion-icon></div>
              <h3>Retention Compliance</h3>
              <p>Medical records retained 3–7 years per statute; financial records 7 years per tax regulations.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="hardware-chip"></ion-icon></div>
              <h3>Security by Design</h3>
              <p>Argon2id auth, MFA for admins, signed webhooks, server-locked sessions and audited timelines.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="people"></ion-icon></div>
              <h3>Scheduling</h3>
              <p>Doctor availability management and automated connection timelines for every consultation.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-band">
        <div class="page-container">
          <h2>Ready to get started?</h2>
          <p>Join clinics and verified doctors delivering care through Teleconsult Hub today.</p>
          <ion-button (click)="router.navigate(['/auth/register'])">Register Now</ion-button>
          <ion-button fill="outline" (click)="router.navigate(['/contact'])">Talk to Our Team</ion-button>
        </div>
      </section>

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .split-layout {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 48px;
      align-items: center;
    }
    .split-layout.reverse .split-text { order: 2; }
    @media (max-width: 768px) {
      .split-layout { grid-template-columns: 1fr; }
      .split-layout.reverse .split-text { order: 0; }
    }
    .split-title {
      font-size: 1.5rem;
      margin: 0 0 20px;
    }
    .check-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .check-list li {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      color: var(--brand-muted);
      font-size: 0.98rem;
      line-height: 1.6;
      margin-bottom: 12px;
    }
    .check-list ion-icon {
      color: var(--ion-color-success);
      font-size: 20px;
      min-width: 20px;
      margin-top: 2px;
    }
    .split-card {
      padding: 32px 28px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
    }
    @media (prefers-color-scheme: dark) {
      .split-card { background: var(--ion-color-dark); }
    }
    .split-card h3 {
      font-size: 1.1rem;
      margin: 0 0 12px;
    }
    .split-card p {
      color: var(--brand-muted);
      line-height: 1.65;
      margin: 0;
      font-size: 0.95rem;
    }
    .split-card .feature-icon {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(13, 148, 136, 0.1);
      color: var(--ion-color-primary);
      font-size: 26px;
      margin-bottom: 18px;
    }
  `]
})
export class ServicesComponent {
  constructor(private router: Router) {
    addIcons({
      medical, documentText, videocam, shieldCheckmark, card, calendar,
      sparkles, wallet, checkmarkCircle, arrowForward, people, ribbon,
      hardwareChip
    });
  }
}
