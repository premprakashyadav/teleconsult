import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { wallet, card, checkmarkCircle, arrowUp } from 'ionicons/icons';

@Component({
  selector: 'app-payouts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, IonContent, IonHeader, IonToolbar, IonTitle, IonCard, IonCardContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon],
  template: `
    <ion-content [fullscreen]="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title>Payouts</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="page-container">
        <div class="page-header">
          <h1>Payouts</h1>
          <p>Manage payout accounts, request withdrawals, and track transactions.</p>
        </div>

        <ion-card class="balance-card">
          <ion-card-content>
            <div class="balance-icon-wrap">
              <ion-icon name="wallet"></ion-icon>
            </div>
            <div class="balance-value">₹{{ availableBalance.toLocaleString() }}</div>
            <div class="balance-subtitle">Available balance · ready for withdrawal</div>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Add Payout Account</h2>
        <ion-card>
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
                  <ion-input type="text" formControlName="ifscCode" (ionInput)="formatIfsc($event)"></ion-input>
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

        <h2 class="section-heading">Linked Payout Accounts</h2>
        <ion-card>
          <ion-card-content>
            <div class="list-item-card" *ngFor="let account of payoutAccounts" [class.primary]="account.isPrimary">
              <div class="item-icon" style="background: rgba(13, 148, 136, 0.12); color: var(--ion-color-primary)">
                <ion-icon name="card"></ion-icon>
              </div>
              <div class="item-body">
                <div class="item-title">
                  {{ account.type }} <span class="primary-tag" *ngIf="account.isPrimary">Primary</span>
                </div>
                <div class="item-subtitle">{{ account.details }}</div>
              </div>
              <span class="status-badge" [class.success]="account.verified" [class.warning]="!account.verified">
                {{ account.verified ? 'Verified' : 'Pending' }}
              </span>
            </div>
            <div class="empty-state" *ngIf="payoutAccounts.length === 0">
              <ion-icon name="card"></ion-icon>
              <p>No payout accounts linked yet.</p>
            </div>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Request Withdrawal</h2>
        <ion-card>
          <ion-card-content>
            <ion-item>
              <ion-label position="floating">Amount (₹)</ion-label>
              <ion-input type="number" [(ngModel)]="withdrawalAmount"></ion-input>
            </ion-item>
            <p class="withdrawal-hint" *ngIf="withdrawalAmount > availableBalance">
              Amount exceeds your available balance.
            </p>
            <ion-button expand="block" [disabled]="!withdrawalAmount || withdrawalAmount > availableBalance" (click)="requestWithdrawal()">
              <ion-icon slot="start" name="arrow-up"></ion-icon>
              Withdraw ₹{{ withdrawalAmount || 0 }}
            </ion-button>
          </ion-card-content>
        </ion-card>

        <h2 class="section-heading">Transaction History</h2>
        <ion-card>
          <ion-card-content>
            <div class="list-item-card" *ngFor="let tx of transactions">
              <div class="item-icon" style="background: rgba(22, 163, 74, 0.12); color: var(--ion-color-success)">
                <ion-icon name="checkmark-circle"></ion-icon>
              </div>
              <div class="item-body">
                <div class="item-title">{{ tx.description }}</div>
                <div class="item-subtitle">{{ tx.date }}</div>
              </div>
              <div class="tx-amount">₹{{ tx.amount.toLocaleString() }}</div>
            </div>
            <div class="empty-state" *ngIf="transactions.length === 0">
              <ion-icon name="wallet"></ion-icon>
              <p>No transactions yet.</p>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .balance-card {
      text-align: center;
      background: linear-gradient(135deg, #0f766e 0%, var(--ion-color-primary) 55%, #0284c7 100%);
      color: #ffffff;
      border: none;
    }
    .balance-icon-wrap {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.18);
      color: #ffffff;
      font-size: 26px;
      margin-bottom: 12px;
    }
    .balance-value {
      font-size: 2.2rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.2;
    }
    .balance-subtitle {
      color: rgba(255, 255, 255, 0.85);
      margin: 4px 0 0;
      font-size: 0.9rem;
    }
    .section-heading {
      font-size: 1.1rem;
      margin: 28px 0 12px;
    }
    ion-item {
      margin-bottom: 8px;
    }
    .list-item-card.primary {
      background: rgba(13, 148, 136, 0.06);
      border-radius: var(--brand-radius);
      padding-left: 12px;
      padding-right: 12px;
    }
    .primary-tag {
      display: inline-block;
      margin-left: 6px;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 600;
      background: rgba(13, 148, 136, 0.12);
      color: var(--ion-color-primary);
      vertical-align: middle;
    }
    .tx-amount {
      font-weight: 700;
      color: var(--ion-color-success);
      white-space: nowrap;
    }
    .withdrawal-hint {
      margin: 0 0 12px;
      color: var(--ion-color-danger);
      font-size: 0.85rem;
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

  formatIfsc(event: Event): void {
    const input = event as CustomEvent<{ value?: string }>;
    const value = input.detail?.value;
    if (value) {
      this.payoutForm.get('ifscCode')?.setValue(value.toUpperCase(), { emitEvent: false });
    }
  }

  addPayoutAccount(): void {
    if (this.payoutForm.invalid) {
      return;
    }

    const value = this.payoutForm.value;
    const details = value.accountType === 'UPI'
      ? value.upiId
      : `${value.accountNumber} • IFSC ${value.ifscCode}`;

    this.payoutAccounts.unshift({
      type: value.accountType,
      details,
      isPrimary: this.payoutAccounts.length === 0,
      verified: false
    });

    this.payoutForm.reset({ accountType: 'UPI' });
  }

  requestWithdrawal(): void {
    const amount = Number(this.withdrawalAmount);
    if (!amount || amount <= 0 || amount > this.availableBalance) {
      return;
    }

    this.transactions.unshift({
      description: 'Withdrawal request (pending verification)',
      amount,
      date: new Date().toLocaleString()
    });
    this.withdrawalAmount = 0;
  }
}
