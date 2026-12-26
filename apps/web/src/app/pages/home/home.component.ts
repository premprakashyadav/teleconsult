import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  medical, videocam, sparkles, shieldCheckmark, wallet, documentText,
  calendar, call, location, checkmarkCircle, time, people, star,
  arrowForward, ribbon, hardwareChip, globe
} from 'ionicons/icons';
import { MarketingHeaderComponent } from '../../shared/marketing-header/marketing-header.component';
import { MarketingFooterComponent } from '../../shared/marketing-footer/marketing-footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonContent, IonButton, IonIcon, MarketingHeaderComponent, MarketingFooterComponent],
  template: `
    <app-marketing-header></app-marketing-header>
    <ion-content [fullscreen]="true">
      <!-- Hero -->
      <section class="hero-banner">
        <div class="page-container">
          <span class="section-eyebrow hero-eyebrow">India's Clinic-to-MBBS Teleconsultation Platform</span>
          <h1>Expert medical opinions, dispatched from your clinic in minutes</h1>
          <p class="hero-subtitle">
            Teleconsult Hub connects clinics with RPACPC-verified MBBS doctors for secure,
            compliant video consultations — with AI-powered intake, escrow-protected payments,
            and statutory-grade medical records.
          </p>
          <div class="hero-actions">
            <ion-button (click)="router.navigate(['/auth/register'])">
              Book a Consultation
            </ion-button>
            <ion-button fill="outline" (click)="router.navigate(['/services'])">
              How It Works
            </ion-button>
          </div>
          <div class="trust-badges">
            <span class="trust-badge"><ion-icon name="shield-checkmark"></ion-icon> RPACPC Verified Doctors</span>
            <span class="trust-badge"><ion-icon name="shield-checkmark"></ion-icon> DPDP Compliant</span>
            <span class="trust-badge"><ion-icon name="wallet"></ion-icon> Escrow-Protected Payments</span>
            <span class="trust-badge"><ion-icon name="videocam"></ion-icon> LiveKit HD Video</span>
          </div>
        </div>
      </section>

      <!-- The Challenge -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">The Challenge</span>
          <h2 class="section-title">Quality specialist care shouldn't depend on your PIN code</h2>
          <p class="section-subtitle">
            Millions of patients in Tier-2, Tier-3 towns and rural India wait days — or travel
            hundreds of kilometres — for a specialist opinion their local clinic could deliver
            today.
          </p>
          <div class="stat-grid">
            <div class="stat-card">
              <ion-icon name="location" class="stat-icon"></ion-icon>
              <div class="stat-value">92%</div>
              <div class="stat-label">of qualified specialists are based in urban areas</div>
            </div>
            <div class="stat-card">
              <ion-icon name="time" class="stat-icon"></ion-icon>
              <div class="stat-value">50+ km</div>
              <div class="stat-label">average distance patients travel for secondary care</div>
            </div>
            <div class="stat-card">
              <ion-icon name="people" class="stat-icon"></ion-icon>
              <div class="stat-value">Days</div>
              <div class="stat-label">of waiting for a specialist opinion at many clinics</div>
            </div>
            <div class="stat-card">
              <ion-icon name="medical" class="stat-icon"></ion-icon>
              <div class="stat-value">1 Platform</div>
              <div class="stat-label">to connect every clinic with verified MBBS doctors</div>
            </div>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="section section-alt">
        <div class="page-container">
          <span class="section-eyebrow">How It Works</span>
          <h2 class="section-title">From intake to e-prescription in four steps</h2>
          <p class="section-subtitle">A dispatch workflow designed for clinic staff — no re-entry, no confusion.</p>
          <div class="step-grid">
            <div class="step-item">
              <h3>Smart Intake</h3>
              <p>Clinic staff enter patient details once. AI extracts and structures intake data automatically.</p>
            </div>
            <div class="step-item">
              <h3>Doctor Matching</h3>
              <p>Requests route to available, RPACPC-verified MBBS doctors based on specialty and schedule.</p>
            </div>
            <div class="step-item">
              <h3>Live Video Consult</h3>
              <p>HD video consultation over LiveKit with server-locked presence for privacy and compliance.</p>
            </div>
            <div class="step-item">
              <h3>Prescription & Records</h3>
              <p>Doctor confirms findings, releases escrowed payment, and the episode is stored for follow-ups.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">Platform Features</span>
          <h2 class="section-title">Everything a modern teleconsultation needs</h2>
          <p class="section-subtitle">Built for Indian clinics, doctors, and patients — secure, compliant, and effortless.</p>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="videocam"></ion-icon></div>
              <h3>HD Video Consultations</h3>
              <p>Real-time consultations powered by LiveKit with server-locked presence and encrypted rooms.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="sparkles"></ion-icon></div>
              <h3>AI-Powered Intake</h3>
              <p>Automatic patient data extraction and zero-re-entry follow-up tracking for every episode.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="shield-checkmark"></ion-icon></div>
              <h3>Verified MBBS Doctors</h3>
              <p>Every doctor is verified against the official RPACPC registry with consent-based checks.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="wallet"></ion-icon></div>
              <h3>Escrow-Protected Payments</h3>
              <p>Razorpay Route on-hold transfers and Cashfree Easy Split — doctors paid only on confirmation.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="document-text"></ion-icon></div>
              <h3>Medical Records</h3>
              <p>Statutory-compliant record retention with episode tracking for initial and follow-up visits.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="calendar"></ion-icon></div>
              <h3>Smart Scheduling</h3>
              <p>Doctor availability management and automated connection timelines for every consultation.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Who it's for -->
      <section class="section section-alt">
        <div class="page-container">
          <span class="section-eyebrow">Who It's For</span>
          <h2 class="section-title">Built for every stakeholder in care delivery</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="medical"></ion-icon></div>
              <h3>For Clinics</h3>
              <p>Dispatch consultations in four steps, manage a prepaid wallet, and track every episode — without hiring specialists.</p>
              <ion-button fill="clear" size="small" (click)="router.navigate(['/auth/register'])">Register Clinic <ion-icon name="arrow-forward" slot="end"></ion-icon></ion-button>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="star"></ion-icon></div>
              <h3>For Doctors</h3>
              <p>Verified MBBS doctors earn from anywhere with flexible availability, secure payouts, and full schedule control.</p>
              <ion-button fill="clear" size="small" (click)="router.navigate(['/auth/register'])">Join as Doctor <ion-icon name="arrow-forward" slot="end"></ion-icon></ion-button>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="people"></ion-icon></div>
              <h3>For Patients</h3>
              <p>Consult verified doctors from your local clinic or at home — faster care, lower cost, complete privacy.</p>
              <ion-button fill="clear" size="small" (click)="router.navigate(['/auth/register'])">Get Started <ion-icon name="arrow-forward" slot="end"></ion-icon></ion-button>
            </div>
          </div>
        </div>
      </section>

      <!-- Why us / compliance -->
      <section class="section">
        <div class="page-container">
          <span class="section-eyebrow">Why Teleconsult Hub</span>
          <h2 class="section-title">Trust is the foundation of healthcare</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="ribbon"></ion-icon></div>
              <h3>Statutory Compliance</h3>
              <p>DPDP Act compliant with medical record retention for 3–7 years and a published grievance officer.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="hardware-chip"></ion-icon></div>
              <h3>Secure by Design</h3>
              <p>Argon2id authentication, MFA for admins, signed LiveKit webhooks, and server-locked sessions.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon"><ion-icon name="globe"></ion-icon></div>
              <h3>Built for India</h3>
              <p>UPI payouts, Razorpay & Cashfree settlements, regional language support, and low-bandwidth friendly.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="cta-band">
        <div class="page-container">
          <h2>Bring specialist care to your clinic today</h2>
          <p>Join hundreds of clinics and verified doctors already delivering care through Teleconsult Hub.</p>
          <ion-button (click)="router.navigate(['/auth/register'])">Create Free Account</ion-button>
          <ion-button fill="outline" (click)="router.navigate(['/contact'])">Talk to Our Team</ion-button>
        </div>
      </section>

      <app-marketing-footer></app-marketing-footer>
    </ion-content>
  `,
  styles: [`
    .hero-eyebrow {
      color: #5eead4;
    }
    .hero-banner .section-eyebrow {
      color: #5eead4;
    }
  `]
})
export class HomeComponent {
  constructor(public router: Router) {
    addIcons({
      medical, videocam, sparkles, shieldCheckmark, wallet, documentText,
      calendar, call, location, checkmarkCircle, time, people, star,
      arrowForward, ribbon, hardwareChip, globe
    });
  }
}
