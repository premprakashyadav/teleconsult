import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonList, IonBadge } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { wallet, add, card, arrowUp } from 'ionicons/icons';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonList, IonBadge],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Clinic Wallet</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card class="balance-card">
          <ion-card-header>
            <ion-icon name="wallet" size="large" color="primary"></ion-icon>
            <ion-card-title>Current Balance</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-label class="balance">₹{{ balance.toLocaleString() }}</ion-label>
            <p class="balance-subtitle">Available for consultations</p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Top Up Wallet</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="topupForm" (ngSubmit)="topup()">
              <ion-item>
                <ion-label position="floating">Amount (₹)</ion-label>
                <ion-input type="number" formControlName="amount"></ion-input>
              </ion-item>

              <div class="quick-amounts">
                <ion-button size="small" fill="outline" (click)="setAmount(1000)">₹1,000</ion-button>
                <ion-button size="small" fill="outline" (click)="setAmount(5000)">₹5,000</ion-button>
                <ion-button size="small" fill="outline" (click)="setAmount(10000)">₹10,000</ion-button>
                <ion-button size="small" fill="outline" (click)="setAmount(25000)">₹25,000</ion-button>
              </div>

              <ion-button type="submit" expand="block" [disabled]="topupForm.invalid">
                <ion-icon slot="start" name="add"></ion-icon>
                Add Funds
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Payment Methods</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item button>
                <ion-icon name="card" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Razorpay</h3>
                  <p>Cards, UPI, Net Banking</p>
                </ion-label>
                <ion-badge color="success" slot="end">Active</ion-badge>
              </ion-item>
              <ion-item button>
                <ion-icon name="card" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>Cashfree</h3>
                  <p>Cards, UPI, Wallets</p>
                </ion-label>
                <ion-badge color="success" slot="end">Active</ion-badge>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Transaction History</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="transaction-item" *ngFor="let tx of transactions">
              <div class="tx-icon" [class.credit]="tx.type === 'credit'" [class.debit]="tx.type === 'debit'">
                <ion-icon [name]="tx.type === 'credit' ? 'arrow-down' : 'arrow-up'"></ion-icon>
              </div>
              <div class="tx-details">
                <h4>{{ tx.description }}</h4>
                <p>{{ tx.date }}</p>
              </div>
              <ion-label [color]="tx.type === 'credit' ? 'success' : 'danger'">
                {{ tx.type === 'credit' ? '+' : '-' }}₹{{ tx.amount.toLocaleString() }}
              </ion-label>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 600px;
      margin: 0 auto;
    }
    .balance-card {
      text-align: center;
      background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-secondary) 100%);
      color: white;
    }
    .balance-card ion-icon {
      color: white;
    }
    .balance-card ion-card-title {
      color: white;
    }
    .balance {
      font-size: 2.5rem;
      font-weight: bold;
      display: block;
      margin-bottom: 8px;
    }
    .balance-subtitle {
      color: rgba(255, 255, 255, 0.8);
      margin: 0;
    }
    ion-item {
      margin-bottom: 16px;
    }
    .quick-amounts {
      display: flex;
      gap: 8px;
      margin: 16px 0;
      flex-wrap: wrap;
    }
    .transaction-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--ion-color-light);
    }
    .transaction-item:last-child {
      border-bottom: none;
    }
    .tx-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .tx-icon.credit {
      background: var(--ion-color-success);
      color: white;
    }
    .tx-icon.debit {
      background: var(--ion-color-danger);
      color: white;
    }
    .tx-details {
      flex: 1;
    }
    .tx-details h4 {
      margin: 0 0 4px 0;
    }
    .tx-details p {
      margin: 0;
      color: var(--ion-color-medium);
      font-size: 0.9em;
    }
  `]
})
export class WalletComponent {
  balance = 15000;
  topupForm: FormGroup;
  transactions = [
    { type: 'debit', description: 'Consultation with Dr. Rajesh Kumar', amount: 550, date: '2026-12-23 10:15' },
    { type: 'credit', description: 'Wallet Top-up', amount: 5000, date: '2026-12-23 09:00' },
    { type: 'debit', description: 'Consultation with Dr. Priya Sharma', amount: 660, date: '2026-12-22 16:30' },
    { type: 'credit', description: 'Refund - Cancelled Consultation', amount: 500, date: '2026-12-22 14:00' }
  ];

  constructor(private fb: FormBuilder) {
    this.topupForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(100), Validators.max(100000)]]
    });
    addIcons({ wallet, add, card, arrowUp });
  }

  setAmount(amount: number) {
    this.topupForm.patchValue({ amount });
  }

  topup() {
    if (this.topupForm.valid) {
      const amount = this.topupForm.value.amount;
      console.log('Top-up amount:', amount);
    }
  }
}
