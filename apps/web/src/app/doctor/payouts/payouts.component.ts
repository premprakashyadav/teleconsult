import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonList, IonBadge } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { wallet, card, checkmarkCircle, arrowUp } from 'ionicons/icons';

@Component({
  selector: 'app-payouts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, IonList, IonBadge],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Payouts</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="container">
        <ion-card class="balance-card">
          <ion-card-header>
            <ion-icon name="wallet" size="large" color="success"></ion-icon>
            <ion-card-title>Available Balance</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-label class="balance">₹{{ availableBalance.toLocaleString() }}</ion-label>
            <p class="balance-subtitle">Ready for withdrawal</p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Add Payout Account</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <form [formGroup]="payoutForm" (ngSubmit)="addPayoutAccount()">
              <ion-item>
                <ion-label position="floating">Account Type</ion-label>
                <ion-select formControlName="accountType">
                  <ion-select-option value="UPI">UPI</ion-select-option>
                  <ion-select-option value="SAVINGS">Savings Account</ion-select-option>
                  <ion-select-option value="CURRENT">Current Account</ion-select-option>
                </ion-select>
              </ion-item>

              <ion-item *ngIf="payoutForm.value.accountType === 'UPI'">
                <ion-label position="floating">UPI ID</ion-label>
                <ion-input type="text" formControlName="upiId" placeholder="yourname@upi"></ion-input>
              </ion-item>

              <ng-container *ngIf="payoutForm.value.accountType === 'SAVINGS' || payoutForm.value.accountType === 'CURRENT'">
                <ion-item>
                  <ion-label position="floating">Account Number</ion-label>
                  <ion-input type="text" formControlName="accountNumber"></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">IFSC Code</ion-label>
                  <ion-input type="text" formControlName="ifscCode" uppercase></ion-input>
                </ion-item>
                <ion-item>
                  <ion-label position="floating">Account Holder Name</ion-label>
                  <ion-input type="text" formControlName="accountHolderName"></ion-input>
                </ion-item>
              </ng-container>

              <ion-item>
                <ion-label position="floating">Beneficiary Name (as per bank)</ion-label>
                <ion-input type="text" formControlName="beneficiaryName"></ion-input>
              </ion-item>

              <ion-button type="submit" expand="block" [disabled]="payoutForm.invalid">
                <ion-icon slot="start" name="card"></ion-icon>
                Add Account
              </ion-button>
            </form>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Linked Payout Accounts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item *ngFor="let account of payoutAccounts" [class.primary]="account.isPrimary">
                <ion-icon name="card" slot="start" color="medium"></ion-icon>
                <ion-label>
                  <h3>{{ account.type }} {{ account.isPrimary ? '(Primary)' : '' }}</h3>
                  <p>{{ account.details }}</p>
                </ion-label>
                <ion-badge [color]="account.verified ? 'success' : 'warning'" slot="end">
                  {{ account.verified ? 'Verified' : 'Pending' }}
                </ion-badge>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Request Withdrawal</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item>
              <ion-label position="floating">Amount (₹)</ion-label>
              <ion-input type="number" [(ngModel)]="withdrawalAmount"></ion-input>
            </ion-item>
            <ion-button expand="block" [disabled]="!withdrawalAmount || withdrawalAmount > availableBalance">
              <ion-icon slot="start" name="arrow-up"></ion-icon>
              Withdraw ₹{{ withdrawalAmount || 0 }}
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Transaction History</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="transaction-item" *ngFor="let tx of transactions">
              <div class="tx-icon success">
                <ion-icon name="checkmark-circle"></ion-icon>
              </div>
              <div class="tx-details">
                <h4>{{ tx.description }}</h4>
                <p>{{ tx.date }}</p>
              </div>
              <ion-label color="success">₹{{ tx.amount.toLocaleString() }}</ion-label>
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
      background: linear-gradient(135deg, var(--ion-color-success) 0%, var(--ion-color-tertiary) 100%);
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
      margin-bottom: 8px;
    }
    ion-item.primary {
      background: var(--ion-color-light);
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
    .tx-icon.success {
      background: var(--ion-color-success);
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
export class PayoutsComponent {
  availableBalance = 45000;
  withdrawalAmount = 0;
  payoutForm: FormGroup;
  payoutAccounts = [
    { type: 'UPI', details: 'doctor@upi', isPrimary: true, verified: true },
    { type: 'SAVINGS', details: 'HDFC Bank - XXXX1234', isPrimary: false, verified: true }
  ];
  transactions = [
    { description: 'Withdrawal to UPI', amount: 15000, date: '2026-12-23 10:00' },
    { description: 'Withdrawal to Savings', amount: 30000, date: '2026-12-20 15:30' }
  ];

  constructor(private fb: FormBuilder) {
    this.payoutForm = this.fb.group({
      accountType: ['UPI', Validators.required],
      upiId: [''],
      accountNumber: [''],
      ifscCode: [''],
      accountHolderName: [''],
      beneficiaryName: ['', Validators.required]
    });
    addIcons({ wallet, card, checkmarkCircle, arrowUp });
  }

  addPayoutAccount() {
    console.log('Add payout account:', this.payoutForm.value);
  }
}
