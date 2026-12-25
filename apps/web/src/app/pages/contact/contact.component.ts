import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonToast } from '@ionic/angular/standalone';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonTextarea, IonButton, IonToast, ReactiveFormsModule],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Contact Us</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Get in Touch</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Have questions? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
            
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
                <ion-textarea rows="4" formControlName="message"></ion-textarea>
              </ion-item>
              
              <ion-button type="submit" [disabled]="contactForm.invalid" expand="block">
                Send Message
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Contact Information</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Email:</strong> support@teleconsult-hub.com</p>
            <p><strong>Phone:</strong> +91 1800-XXX-XXXX</p>
            <p><strong>Address:</strong> Mumbai, Maharashtra, India</p>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-toast [isOpen]="showToast" message="Message sent successfully!" duration="3000" (didDismiss)="showToast = false"></ion-toast>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    form {
      margin-top: 20px;
    }
    ion-item {
      margin-bottom: 16px;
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

  submit() {
    if (this.contactForm.valid) {
      console.log('Form submitted:', this.contactForm.value);
      this.showToast = true;
      this.contactForm.reset();
    }
  }
}
