import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero { 
  slides = [
    { title: 'MY BANK TAKES CARE OF EVERYTHING', text: 'Benefit from CCA-Bank', image: '/images/slide-1.jpg' },
    { title: 'CREDIT CARDS', text: 'Choose a more practical and secure debit card.', image: '/images/slide-2.jpg' },
    { title: 'WOMAN BANKING', text: 'Facilitating access to financial products and services for women', image: '/images/slide-3.jpg' },
    { title: 'CCA STARTER', text: 'Students, take control of your future', image: '/images/slide-4.jpg' },
  ];
  
  current = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.timer = setInterval(() => this.next(), 5000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  next() {
    this.current.update(i => (i + 1) % this.slides.length);
  }

  prev() {
    this.current.update(i => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(i: number) {
    this.current.set(i);
  }

}
