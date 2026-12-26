import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonHeader, IonToolbar, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { medical, menu, close } from 'ionicons/icons';

@Component({
  selector: 'app-marketing-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IonHeader, IonToolbar, IonButton, IonIcon],
  template: `
    <ion-header class="marketing-header">
      <ion-toolbar>
        <div class="nav-wrap">
          <a routerLink="/" class="brand">
            <span class="brand-icon"><ion-icon name="medical"></ion-icon></span>
            <span class="brand-name">Teleconsult<em>Hub</em></span>
          </a>

          <nav class="desktop-nav">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
            <a routerLink="/about" routerLinkActive="active">About Us</a>
            <a routerLink="/services" routerLinkActive="active">Services</a>
            <a routerLink="/contact" routerLinkActive="active">Contact</a>
          </nav>

          <div class="nav-actions">
            <a routerLink="/auth/login" class="login-link">Login</a>
            <ion-button routerLink="/auth/register" size="small" class="cta-btn">Get Started</ion-button>
            <button class="hamburger" (click)="menuOpen.set(!menuOpen())" aria-label="Toggle menu">
              <ion-icon [name]="menuOpen() ? 'close' : 'menu'"></ion-icon>
            </button>
          </div>
        </div>

        @if (menuOpen()) {
          <nav class="mobile-nav">
            <a routerLink="/" (click)="menuOpen.set(false)">Home</a>
            <a routerLink="/about" (click)="menuOpen.set(false)">About Us</a>
            <a routerLink="/services" (click)="menuOpen.set(false)">Services</a>
            <a routerLink="/contact" (click)="menuOpen.set(false)">Contact</a>
            <a routerLink="/auth/login" (click)="menuOpen.set(false)">Login</a>
            <ion-button routerLink="/auth/register" expand="block" (click)="menuOpen.set(false)">Get Started</ion-button>
          </nav>
        }
      </ion-toolbar>
    </ion-header>
  `,
  styles: [`
    .marketing-header {
      --background: rgba(255, 255, 255, 0.92);
      --border-width: 0 0 1px 0;
      --border-color: var(--brand-border);
      backdrop-filter: blur(12px);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    @media (prefers-color-scheme: dark) {
      .marketing-header {
        --background: rgba(15, 23, 42, 0.92);
      }
    }
    .nav-wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 16px;
      min-height: 56px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }
    .brand-icon {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0d9488, #0284c7);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
    .brand-name {
      font-size: 1.15rem;
      font-weight: 800;
      color: var(--brand-ink);
      letter-spacing: -0.02em;
    }
    .brand-name em {
      font-style: normal;
      color: var(--ion-color-primary);
    }
    .desktop-nav {
      display: flex;
      gap: 28px;
    }
    .desktop-nav a {
      text-decoration: none;
      color: var(--brand-muted);
      font-weight: 500;
      font-size: 0.95rem;
      padding: 6px 2px;
      border-bottom: 2px solid transparent;
    }
    .desktop-nav a:hover,
    .desktop-nav a.active {
      color: var(--ion-color-primary);
      border-bottom-color: var(--ion-color-primary);
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .login-link {
      text-decoration: none;
      color: var(--brand-ink);
      font-weight: 600;
      font-size: 0.95rem;
    }
    .cta-btn {
      --background: var(--ion-color-primary);
      --color: #fff;
      --border-radius: 10px;
      font-weight: 600;
    }
    .hamburger {
      display: none;
      background: none;
      border: none;
      font-size: 26px;
      color: var(--brand-ink);
      cursor: pointer;
      padding: 4px;
    }
    .mobile-nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 12px 20px 20px;
      border-top: 1px solid var(--brand-border);
      background: var(--ion-color-light);
    }
    .mobile-nav a {
      text-decoration: none;
      color: var(--brand-ink);
      font-weight: 500;
      padding: 10px 4px;
      border-bottom: 1px solid var(--brand-border);
    }
    .mobile-nav ion-button {
      margin-top: 12px;
    }
    @media (max-width: 768px) {
      .desktop-nav, .login-link { display: none; }
      .hamburger { display: block; }
    }
  `]
})
export class MarketingHeaderComponent {
  menuOpen = signal(false);

  constructor() {
    addIcons({ medical, menu, close });
  }
}
