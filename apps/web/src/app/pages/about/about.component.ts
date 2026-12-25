import { Component } from '@angular/core';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>About Us</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>About Teleconsult Hub</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Teleconsult Hub is India's premier clinic-to-MBBS teleconsultation platform, designed to bridge the gap between healthcare facilities and qualified medical professionals.</p>
            
            <h3>Our Mission</h3>
            <p>To democratize access to quality healthcare by enabling seamless, secure, and compliant teleconsultations between clinics and verified MBBS doctors across India.</p>
            
            <h3>Our Vision</h3>
            <p>A healthcare ecosystem where every clinic can access specialist expertise instantly, and every patient receives timely medical attention regardless of geographical barriers.</p>
            
            <h3>Why Choose Us?</h3>
            <ul>
              <li><strong>RPACPC Verified:</strong> All doctors are verified through the official RPACPC API</li>
              <li><strong>DPDP Compliant:</strong> Full compliance with India's Digital Personal Data Protection Act</li>
              <li><strong>Secure Payments:</strong> Escrow-protected transactions with Razorpay Route and Cashfree</li>
              <li><strong>Real-time Video:</strong> LiveKit-powered consultations with server-locked presence</li>
              <li><strong>AI-Powered:</strong> Intelligent patient data extraction and workflow automation</li>
            </ul>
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
export class AboutComponent {}
