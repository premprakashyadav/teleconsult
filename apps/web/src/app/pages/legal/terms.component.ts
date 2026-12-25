import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Terms & Conditions</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Terms & Conditions</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Last Updated:</strong> December 23, 2026</p>
            
            <h3>1. Acceptance of Terms</h3>
            <p>By accessing and using Teleconsult Hub, you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use our platform.</p>
            
            <h3>2. Eligibility</h3>
            <p>To use our platform, you must:</p>
            <ul>
              <li>Be at least 18 years of age</li>
              <li>Have the legal capacity to enter into contracts</li>
              <li>For doctors: possess valid MBBS registration verified through RPACPC</li>
              <li>For clinics: be a registered healthcare facility in India</li>
            </ul>
            
            <h3>3. User Accounts</h3>
            <p>You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.</p>
            
            <h3>4. Medical Consultations</h3>
            <p>Teleconsult Hub facilitates connections between clinics and doctors. We do not provide medical advice directly. All medical consultations are conducted by licensed healthcare professionals.</p>
            
            <h3>5. Payment Terms</h3>
            <p>Payments are processed through Razorpay Route and Cashfree Easy Split. Clinics maintain prepaid wallets, and doctors receive payouts to verified accounts. All transactions are subject to our payment terms and conditions.</p>
            
            <h3>6. Data Protection</h3>
            <p>We comply with the Digital Personal Data Protection Act (DPDP). Your personal and medical data is processed in accordance with our Privacy Policy.</p>
            
            <h3>7. Intellectual Property</h3>
            <p>All content, trademarks, and intellectual property on Teleconsult Hub are owned by us or our licensors. Unauthorized use is prohibited.</p>
            
            <h3>8. Limitation of Liability</h3>
            <p>To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform.</p>
            
            <h3>9. Termination</h3>
            <p>We reserve the right to suspend or terminate your account at any time for violation of these terms or for any other reason at our sole discretion.</p>
            
            <h3>10. Governing Law</h3>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.</p>
            
            <h3>11. Account Deletion</h3>
            <p>You may request account deletion through our dedicated account deletion page. Medical records will be retained in accordance with statutory requirements.</p>
            
            <h3>12. Modifications</h3>
            <p>We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of modified terms.</p>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    h3 {
      margin-top: 24px;
      color: var(--ion-color-primary);
    }
    ul {
      padding-left: 20px;
    }
    li {
      margin-bottom: 8px;
    }
  `]
})
export class TermsComponent {}
