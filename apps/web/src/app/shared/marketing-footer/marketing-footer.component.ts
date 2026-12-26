import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { medical, mail, call, location, logoInstagram, logoFacebook, logoLinkedin, logoYoutube } from 'ionicons/icons';

@Component({
  selector: 'app-marketing-footer',
  standalone: true,
  imports: [RouterLink, IonIcon],
  template: `
    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand">
            <span class="brand-icon"><ion-icon name="medical"></ion-icon></span>
            <span class="brand-name">Teleconsult<em>Hub</em></span>
          </div>
          <p>India's clinic-to-MBBS teleconsultation platform. Connecting clinics with verified medical professionals for secure, compliant video consultations.</p>
          <div class="socials">
            <a href="#" aria-label="Facebook"><ion-icon name="logo-facebook"></ion-icon></a>
            <a href="#" aria-label="Instagram"><ion-icon name="logo-instagram"></ion-icon></a>
            <a href="#" aria-label="LinkedIn"><ion-icon name="logo-linkedin"></ion-icon></a>
            <a href="#" aria-label="YouTube"><ion-icon name="logo-youtube"></ion-icon></a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Platform</h4>
          <a routerLink="/">Home</a>
          <a routerLink="/about">About Us</a>
          <a routerLink="/services">Services</a>
          <a routerLink="/contact">Contact</a>
        </div>

        <div class="footer-col">
          <h4>For Users</h4>
          <a routerLink="/auth/register">Register</a>
          <a routerLink="/auth/login">Login</a>
          <a routerLink="/clinic">Clinic Portal</a>
          <a routerLink="/doctor">Doctor Portal</a>
          <a routerLink="/patient">Patient Portal</a>
        </div>

        <div class="footer-col">
          <h4>Legal & Contact</h4>
          <a routerLink="/termsand-conditions">Terms & Conditions</a>
          <a routerLink="/privacy-policy">Privacy Policy</a>
          <a routerLink="/account-deletion">Account Deletion</a>
          <span class="contact-line"><ion-icon name="mail"></ion-icon> support&#64;teleconsult-hub.com</span>
          <span class="contact-line"><ion-icon name="call"></ion-icon> +91 1800-XXX-XXXX</span>
          <span class="contact-line"><ion-icon name="location"></ion-icon> Mumbai, Maharashtra, India</span>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; {{ year }} Teleconsult Hub. All rights reserved.</span>
        <span>DPDP Compliant &bull; RPACPC Verified Doctors &bull; 100% Secure Payments</span>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      background: #0f172a;
      color: #cbd5e1;
      padding: 56px 0 0;
      margin-top: 0;
    }
    .footer-grid {
      display: grid;
      grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
      gap: 40px;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px 40px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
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
      color: #fff;
      letter-spacing: -0.02em;
    }
    .brand-name em {
      font-style: normal;
      color: #2dd4bf;
    }
    .footer-brand p {
      font-size: 0.9rem;
      line-height: 1.7;
      color: #94a3b8;
      max-width: 320px;
    }
    .socials {
      display: flex;
      gap: 12px;
      margin-top: 20px;
    }
    .socials a {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      font-size: 18px;
      text-decoration: none;
      transition: background 0.2s;
    }
    .socials a:hover {
      background: #0d9488;
      color: #fff;
    }
    .footer-col h4 {
      color: #fff;
      font-size: 0.95rem;
      margin: 0 0 18px;
      font-weight: 700;
    }
    .footer-col a {
      display: block;
      color: #94a3b8;
      text-decoration: none;
      font-size: 0.9rem;
      padding: 6px 0;
    }
    .footer-col a:hover {
      color: #2dd4bf;
    }
    .contact-line {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.88rem;
      color: #94a3b8;
      padding: 5px 0;
    }
    .contact-line ion-icon {
      font-size: 16px;
      color: #2dd4bf;
    }
    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding: 20px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
      max-width: 1200px;
      margin: 0 auto;
      font-size: 0.82rem;
      color: #64748b;
    }
    @media (max-width: 900px) {
      .footer-grid {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 560px) {
      .footer-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class MarketingFooterComponent {
  year = new Date().getFullYear();

  constructor() {
    addIcons({ medical, mail, call, location, logoInstagram, logoFacebook, logoLinkedin, logoYoutube });
  }
}
