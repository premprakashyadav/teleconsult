import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { wallet, add, card, arrowUp, arrowDown, cardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonGrid, IonRow, IonCol],
  template: `
    <ion-header collapse="condense">
      <ion-toolbar>
        <ion-title>Clinic Wallet</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content [fullscreen]="true">
      <div class="page-container">
        <div class="page-header">
          <h1>Wallet</h1>
          <p>Manage your clinic's prepaid balance for consultations.</p>
        </div>

        <ion-card class="balance-hero">
          <ion-card-content>
            <div class="balance-eyebrow">
              <ion-icon name="wallet"></ion-icon>
              Available Balance
            </div>
            <div class="balance">₹{{ balance.toLocaleString() }}</div>
            <div class="balance-subtitle">Available for consultations & payouts</div>
            <ion-button size="small" fill="outline" class="balance-cta">
              <ion-icon slot="start" name="add"></ion-icon>
              Top Up
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-grid>
          <ion-row>
            <ion-col size="12" size-lg="6">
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
                  <div class="list-item-card">
                    <div class="item-icon"><ion-icon name="card-outline"></ion-icon></div>
                    <div class="item-body">
                      <div class="item-title">Razorpay</div>
                      <div class="item-subtitle">Cards, UPI, Net Banking</div>
                    </div>
                    <span class="status-badge success">Active</span>
                  </div>
                  <div class="list-item-card">
                    <div class="item-icon"><ion-icon name="card-outline"></ion-icon></div>
                    <div class="item-body">
                      <div class="item-title">Cashfree</div>
                      <div class="item-subtitle">Cards, UPI, Wallets</div>
                    </div>
                    <span class="status-badge success">Active</span>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>

            <ion-col size="12" size-lg="6">
              <ion-card>
                <ion-card-header>
                  <ion-card-title>Transaction History</ion-card-title>
                </ion-card-header>
                <ion-card-content>
                  <div class="transaction-item list-item-card" *ngFor="let tx of transactions">
                    <div class="tx-icon" [class.credit]="tx.type === 'credit'" [class.debit]="tx.type === 'debit'">
                      <ion-icon [name]="tx.type === 'credit' ? 'arrow-down' : 'arrow-up'"></ion-icon>
                    </div>
                    <div class="item-body tx-details">
                      <div class="item-title">{{ tx.description }}</div>
                      <div class="item-subtitle">{{ tx.date }}</div>
                    </div>
                    <ion-label class="tx-amount" [color]="tx.type === 'credit' ? 'success' : 'danger'">
                      {{ tx.type === 'credit' ? '+' : '-' }}₹{{ tx.amount.toLocaleString() }}
                    </ion-label>
                  </div>
                  <div class="empty-state" *ngIf="!transactions.length">
                    <ion-icon name="wallet"></ion-icon>
                    <p>No transactions yet</p>
                  </div>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>
      </div>
    </ion-content>
  `,
  styles: [`
    .page-container {
      max-width: 1100px;
      padding-bottom: 32px;
    }
    .balance-hero {
      background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-secondary) 100%);
      border: none;
      margin-bottom: 20px;
    }
    .balance-hero ion-card-content {
      padding: 28px 24px;
      text-align: center;
    }
    .balance-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: rgba(255, 255, 255, 0.85);
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 8px;
    }
    .balance {
      font-size: 2.6rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.1;
      margin-bottom: 6px;
    }
    .balance-subtitle {
      color: rgba(255, 255, 255, 0.8);
      margin: 0 0 18px;
      font-size: 0.9rem;
    }
    .balance-hero .balance-cta {
      --color: #ffffff;
      --border-color: rgba(255, 255, 255, 0.6);
      --background: rgba(255, 255, 255, 0.12);
    }
    ion-item {
      margin-bottom: 12px;
    }
    .quick-amounts {
      display: flex;
      gap: 8px;
      margin: 12px 0 20px;
      flex-wrap: wrap;
    }
    .transaction-item {
      padding: 12px 0;
    }
    .tx-icon {
      width: 40px;
      height: 40px;
      min-width: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
    .tx-icon.credit {
      background: rgba(22, 163, 74, 0.12);
      color: var(--ion-color-success);
    }
    .tx-icon.debit {
      background: rgba(220, 38, 38, 0.12);
      color: var(--ion-color-danger);
    }
    .tx-details {
      min-width: 0;
    }
    .tx-amount {
      font-weight: 700;
      font-size: 0.95rem;
      white-space: nowrap;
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
    addIcons({ wallet, add, card, arrowUp, arrowDown, cardOutline });
  }

  setAmount(amount: number) {
    this.topupForm.patchValue({ amount });
  }

  topup() {
    if (!this.topupForm.valid) {
      return;
    }

    const amount = Number(this.topupForm.value.amount);
    this.balance += amount;
    this.transactions.unshift({
      type: 'credit',
      description: 'Wallet Top-up',
      amount,
      date: new Date().toLocaleString()
    });
    this.topupForm.reset();
  }
}
