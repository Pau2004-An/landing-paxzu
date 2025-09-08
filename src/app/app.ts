import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ContactComponent } from './components/contact/contact.component';
import { ProductsCarousel } from './components/products-carousel/products-carousel';
import { Cta } from './cta/cta';
import { Footer } from './footer/footer';
import { CookieConsent } from './components/cookie-consent/cookie-consent';



@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [HeaderComponent, HeroComponent, ContactComponent, ProductsCarousel, Cta, Footer, CookieConsent],
})
export class App {
  protected readonly title = signal('landing-paxzu');

  // Aquí agregamos el array de productos
  products = [
    { image: 'assets/img/prod1.png', alt: 'Producto 1' },
    { image: 'assets/img/prod2.png', alt: 'Producto 2' },
    { image: 'assets/img/prod3.png', alt: 'Producto 3' },
    { image: 'assets/img/prod4.png', alt: 'Producto 4' },
    { image: 'assets/img/prod5.png', alt: 'Producto 5' }
  ];
}
