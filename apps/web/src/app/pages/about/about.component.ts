import { Component } from '@angular/core';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  checkmarkCircle, shieldCheckmark, wallet, videocam, sparkles,
  heart, people, hardwareChip, arrowForward, medical, time
} from 'ionicons/icons';
import { Router } from '@angular/router';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, MarketingHeaderComponent, MarketingFooterComponent],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="page-hero">
        <div class="page-container">
          <span class="section-eyebrow">About Teleconsult Hub</span>
          <h1>Bridging clinics and verified MBBS doctors across India</h1>
          <p>
            Teleconsult Hub is a clinic-to-MBBS teleconsultation platform that lets healthcare
            facilities deliver specialist opinions through secure, compliant video consultations —
            with AI-powered intake and escrow-protected payments built in.
          </p>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="section">
        <div class="page-container">
          <div class="mv-grid">
            <div class="mv-card">
              <span class="section-eyebrow">Our Mission</span>
              <h2 class="mv-title">Democratize access to quality healthcare</h2>
              <p class="mv-text">
                Enable seamless, secure, and compliant teleconsultations between clinics and
                verified MBBS doctors across India — so every patient receives timely medical
                attention regardless of geography.
              </p>
            </div>
            <div class="mv-card mv-alt">
              <span class="section-eyebrow">Our Vision</span>
              <h2 class="mv-title">A connected care ecosystem</h2>
              <p class="mv-text">
                A future where every clinic can access specialist expertise instantly, every doctor
                can practise from anywhere, and every patient gets faster, more affordable care.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose Us -->
      <section class="section section-alt">
        <div class="page-container">
          <span class="section-eyebrow">Why Choose Us</span>
          <h2 class="section-title">Trust built into every consultation</h2>
          <p class="section-subtitle">
            From doctor verification to payment escrow and record retention, compliance is not
            an afterthought — it's the foundation.
          </p>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="shield-checkmark"></ion-icon></div>
              <h3>RPACPC Verified Doctors</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Every MBBS verified against the official RPACPC registry</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Consent-based verification with state medical council codes</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Continuous re-verification for active doctors</li>
              </ul>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="sparkles"></ion-icon></div>
              <h3>AI-Powered Intake</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Automatic extraction of patient data from documents</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Zero re-entry follow-up tracking</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Initial vs follow-up fee preview</li>
              </ul>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="wallet"></ion-icon></div>
              <h3>Escrow-Protected Payments</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Razorpay Route on-hold transfers released only on prescription</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Cashfree Easy Split vendor settlements</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Prepaid clinic wallets with transparent ledgers</li>
              </ul>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="videocam"></ion-icon></div>
              <h3>Secure HD Video</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> LiveKit-powered consultations with encrypted rooms</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Server-locked presence — no manual join bypass</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Signed webhooks and audited connection timelines</li>
              </ul>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="heart"></ion-icon></div>
              <h3>DPDP Compliant</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Full Digital Personal Data Protection Act compliance</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Medical records retained 3–7 years as per statute</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Published grievance officer and account deletion flow</li>
              </ul>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="hardware-chip"></ion-icon></div>
              <h3>Built by Experts</h3>
              <ul class="check-list">
                <li><ion-icon name="checkmark-circle"></ion-icon> Healthcare workflow designers with clinic operations experience</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Security engineers specialising in health-data platforms</li>
                <li><ion-icon name="checkmark-circle"></ion-icon> Compliance advisors versed in Indian medical regulations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">Our Impact</span>
          <h2 class="section-title">Specialist access, measured</h2>
          <p class="section-subtitle">Numbers that reflect the gap Teleconsult Hub is closing.</p>
          <div class="stat-grid">
            <div class="stat-card">
              <ion-icon name="people" class="stat-icon"></ion-icon>
              <div class="stat-value">1,00,000+</div>
              <div class="stat-label">patients in Tier-2, Tier-3 and rural India waiting on specialist opinions</div>
            </div>
            <div class="stat-card">
              <ion-icon name="medical" class="stat-icon"></ion-icon>
              <div class="stat-value">92%</div>
              <div class="stat-label">of qualified specialists are concentrated in urban areas</div>
            </div>
            <div class="stat-card">
              <ion-icon name="time" class="stat-icon"></ion-icon>
              <div class="stat-value">Minutes</div>
              <div class="stat-label">from clinic intake to a live specialist video consultation</div>
            </div>
            <div class="stat-card">
              <ion-icon name="checkmark-circle" class="stat-icon"></ion-icon>
              <div class="stat-value">100%</div>
              <div class="stat-label">of doctors verified against the official RPACPC registry</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Who we are -->
      <section class="section section-alt">
        <div class="page-container">
          <span class="section-eyebrow">Who We Are</span>
          <h2 class="section-title">Built by healthcare & technology experts</h2>
          <p class="section-subtitle">
            Teleconsult Hub was founded by a team spanning clinical operations, health-tech
            engineering, payments infrastructure and regulatory compliance.
          </p>
          <div class="team-grid">
            <div class="team-card">
              <div class="team-role">Clinical Operations Leads</div>
              <p>Former clinic managers and telemedicine coordinators who designed the four-step dispatch workflow around how clinics actually operate.</p>
            </div>
            <div class="team-card">
              <div class="team-role">Health-Tech Engineers</div>
              <p>Engineers with deep experience in real-time video (LiveKit), payment rails (Razorpay Route, Cashfree) and health-data security.</p>
            </div>
            <div class="team-card">
              <div class="team-role">Compliance & Legal Advisors</div>
              <p>Advisors specialising in the DPDP Act, medical record retention statutes and RPACPC registration requirements.</p>
            </div>
            <div class="team-card">
              <div class="team-role">Verified Medical Advisors</div>
              <p>Practising MBBS doctors who review platform workflows to keep consultation quality and safety at the centre.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-band">
        <div class="page-container">
          <h2>Join the clinics and doctors already on Teleconsult Hub</h2>
          <p>Create a free account and dispatch your first consultation in minutes.</p>
          <ion-button (click)="router.navigate(['/auth/register'])">Create Free Account</ion-button>
          <ion-button fill="outline" (click)="router.navigate(['/contact'])">Talk to Our Team</ion-button>
        </div>
      </section>

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .mv-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
    }
    .mv-card {
      padding: 36px 32px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
    }
    @media (prefers-color-scheme: dark) {
      .mv-card { background: var(--ion-color-dark); }
    }
    .mv-card.mv-alt {
      background: linear-gradient(135deg, rgba(13, 148, 136, 0.08), rgba(2, 132, 199, 0.06));
    }
    .mv-title {
      font-size: 1.25rem;
      margin: 0 0 14px;
    }
    .mv-text {
      color: var(--brand-muted);
      line-height: 1.7;
      margin: 0;
    }
    .check-list {
      list-style: none;
      padding: 0;
      margin: 14px 0 0;
    }
    .check-list li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      color: var(--brand-muted);
      font-size: 0.92rem;
      line-height: 1.55;
      margin-bottom: 8px;
    }
    .check-list ion-icon {
      color: var(--ion-color-success);
      font-size: 18px;
      min-width: 18px;
      margin-top: 2px;
    }
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 24px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .team-card {
      padding: 28px 24px;
      background: #ffffff;
      border: 1px solid var(--brand-border);
      border-radius: var(--brand-radius);
      box-shadow: var(--brand-shadow);
    }
    @media (prefers-color-scheme: dark) {
      .team-card { background: var(--ion-color-dark); }
    }
    .team-card .team-role {
      font-weight: 700;
      color: var(--ion-color-primary);
      font-size: 0.95rem;
      margin-bottom: 10px;
    }
    .team-card p {
      color: var(--brand-muted);
      line-height: 1.65;
      margin: 0;
      font-size: 0.92rem;
    }
  `]
})
export class AboutComponent {
  constructor(public router: Router) {
    addIcons({
      checkmarkCircle, shieldCheckmark, wallet, videocam, sparkles,
      heart, people, hardwareChip, arrowForward, medical, time
    });
  }
}
