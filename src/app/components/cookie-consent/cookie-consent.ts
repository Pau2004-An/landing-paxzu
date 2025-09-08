import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  templateUrl: './cookie-consent.html',
  styleUrls: ['./cookie-consent.scss'],
  imports: [CommonModule]
})
export class CookieConsent {
  showConsent = true;

ngOnInit() {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    const consent = localStorage.getItem('cookiesAccepted');
    this.showConsent = !consent;
  } else {
    this.showConsent = false; // evita errores en SSR
  }
}

acceptCookies() {
  if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
    localStorage.setItem('cookiesAccepted', 'true');
  }
  this.showConsent = false;
}


  closeConsent() {
    this.showConsent = false;
  }
}
