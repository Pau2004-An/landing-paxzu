import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  QueryList,
  ViewChild,
  ViewChildren
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Product {
  id?: number;
  image: string;
  alt?: string;
  title?: string;
}

@Component({
  selector: 'app-products-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-carousel.html',
  styleUrls: ['./products-carousel.scss']
})
export class ProductsCarousel implements AfterViewInit {
  @Input() products: Product[] = [];

  @ViewChild('track', { static: false }) track!: ElementRef<HTMLDivElement>;
  @ViewChildren('item') items!: QueryList<ElementRef<HTMLDivElement>>;

  currentIndex = 0;
  canPrev = false;
  canNext = false;
  private scrollTimeout: any;

  ngAfterViewInit() {
    setTimeout(() => {
      this.centerItem(this.currentIndex, false);
      this.updateNav();
    }, 50);
  }

  prev() {
    if (this.currentIndex === 0) {
      this.goTo(this.products.length - 1);
    } else {
      this.goTo(this.currentIndex - 1);
    }
  }

  next() {
    if (this.currentIndex === this.products.length - 1) {
      this.goTo(0);
    } else {
      this.goTo(this.currentIndex + 1);
    }
  }

  goTo(idx: number) {
    this.currentIndex = idx;
    this.centerItem(idx, true);
    this.updateNav();
  }

  private centerItem(idx: number, smooth = true) {
    const trackEl = this.track?.nativeElement;
    const itemEl = this.items.toArray()[idx]?.nativeElement;
    if (!trackEl || !itemEl) return;

    const left = itemEl.offsetLeft;
    const width = itemEl.offsetWidth;
    const containerWidth = trackEl.clientWidth;
    const scrollTarget = left + width / 2 - containerWidth / 2;

    //Fallback
    if (typeof (trackEl as any).scrollTo === 'function') {
      trackEl.scrollTo({
        left: Math.max(0, scrollTarget),
        behavior: smooth ? 'smooth' : 'auto'
      });
    } else {
      trackEl.scrollLeft = Math.max(0, scrollTarget);
    }
  }

  onScroll() {
    // Debounce para calcular solo al final del scroll
    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
    this.scrollTimeout = setTimeout(() => {
      const trackEl = this.track.nativeElement;
      const center = trackEl.scrollLeft + trackEl.clientWidth / 2;

      let closest = 0;
      let min = Infinity;
      this.items.forEach((it, idx) => {
        const el = it.nativeElement;
        const elCenter = el.offsetLeft + el.clientWidth / 2;
        const diff = Math.abs(center - elCenter);
        if (diff < min) {
          min = diff;
          closest = idx;
        }
      });

      this.currentIndex = closest;
      this.updateNav();
    }, 100);
  }

  private updateNav() {
    this.canPrev = this.currentIndex > 0;
    this.canNext = this.currentIndex < this.products.length - 1;
  }

  @HostListener('window:resize')
  onResize() {
    // Recentrar al redimensionar
    setTimeout(() => this.centerItem(this.currentIndex, false), 80);
  }
}
