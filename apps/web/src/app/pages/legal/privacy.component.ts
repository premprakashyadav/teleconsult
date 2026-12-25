import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Privacy Policy</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Privacy Policy</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Last Updated:</strong> December 23, 2026</p>
            
            <h3>1. Introduction</h3>
            <p>Teleconsult Hub is committed to protecting your privacy and ensuring the security of your personal and medical data. This Privacy Policy explains how we collect, use, and protect your information in compliance with the Digital Personal Data Protection Act (DPDP), 2023.</p>
            
            <h3>2. Data We Collect</h3>
            <p>We collect the following types of data:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, email, phone number, address</li>
              <li><strong>Medical Information:</strong> Consultation records, prescriptions, medical history</li>
              <li><strong>Professional Information:</strong> For doctors: MBBS registration details, qualifications</li>
              <li><strong>Financial Information:</strong> Payment details (processed securely via payment gateways)</li>
              <li><strong>Usage Data:</strong> Platform usage patterns, logs, and analytics</li>
            </ul>
            
            <h3>3. Legal Basis for Processing</h3>
            <p>We process your data based on:</p>
            <ul>
              <li>Your explicit consent</li>
              <li>Contractual necessity for service provision</li>
              <li>Legal obligations (medical record retention)</li>
              <li>Legitimate interests (platform security, fraud prevention)</li>
            </ul>
            
            <h3>4. Data Sharing</h3>
            <p><strong>Zero Ad-Sharing Policy:</strong> We do not share your data with advertisers or third parties for advertising purposes.</p>
            <p>We may share data with:</p>
            <ul>
              <li>Doctors and clinics for consultation purposes (with your consent)</li>
              <li>Payment processors (Razorpay, Cashfree) for transaction processing</li>
              <li>Regulatory authorities when required by law</li>
              <li>Service providers who assist in platform operations (under strict data processing agreements)</li>
            </ul>
            
            <h3>5. Third-Party AI Consent</h3>
            <p>Our platform uses AI services for:</p>
            <ul>
              <li>Patient data extraction from documents</li>
              <li>MBBS registration verification via RPACPC API</li>
              <li>Consultation workflow automation</li>
            </ul>
            <p>By using our platform, you consent to the use of these AI services for the purposes described above. You may withdraw this consent at any time through your account settings, though this may affect certain platform features.</p>
            
            <h3>6. Data Security</h3>
            <p>We implement industry-standard security measures including:</p>
            <ul>
              <li>End-to-end encryption for video consultations</li>
              <li>Argon2id password hashing</li>
              <li>Multi-factor authentication for sensitive operations</li>
              <li>Regular security audits and penetration testing</li>
              <li>Secure data storage with access controls</li>
            </ul>
            
            <h3>7. Data Retention</h3>
            <p>We retain data as follows:</p>
            <ul>
              <li><strong>Medical Records:</strong> Retained for the period required by applicable law (typically 3-5 years for consultation records, longer for surgical/serious cases)</li>
              <li><strong>Financial Records:</strong> Retained for 7 years as per tax regulations</li>
              <li><strong>Account Data:</strong> Retained until account deletion request is processed</li>
              <li><strong>Analytics Data:</strong> Retained for 24 months unless used for security purposes</li>
            </ul>
            
            <h3>8. Your Rights</h3>
            <p>Under the DPDP, you have the right to:</p>
            <ul>
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Erasure of your data (right to be forgotten)</li>
              <li>Data portability</li>
              <li>Withdraw consent</li>
              <li>Object to processing</li>
            </ul>
            
            <h3>9. DPDP Grievance Officer</h3>
            <p>If you have any concerns about our data processing practices, please contact our Grievance Officer:</p>
            <ul>
              <li><strong>Name:</strong> [Designated Grievance Officer Name]</li>
              <li><strong>Email:</strong> dpdp.grievance@teleconsult-hub.com</li>
              <li><strong>Address:</strong> [Office Address], Mumbai, Maharashtra, India</li>
              <li><strong>Response Time:</strong> We will acknowledge your grievance within 48 hours and resolve it within 30 days</li>
            </ul>
            
            <h3>10. International Data Transfers</h3>
            <p>Your data is primarily stored within India. Any international transfers comply with DPDP requirements and are only made to jurisdictions with adequate data protection laws or with appropriate safeguards.</p>
            
            <h3>11. Children's Privacy</h3>
            <p>Our platform is not intended for children under 18. We do not knowingly collect data from minors.</p>
            
            <h3>12. Changes to This Policy</h3>
            <p>We will notify you of material changes to this Privacy Policy via email or platform notification. Continued use of the platform after such changes constitutes acceptance.</p>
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
export class PrivacyComponent {}
