import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ RouterLink ],
  selector: 'app-access-cards',
  styleUrl: './access-cards.css',
  templateUrl: './access-cards.html',
})
export class AccessCards {
  cards = [
    {
      title: 'INDIVIDUALS',
      icon: '👤',
      color: 'bg-cca-purple',
      pattern: false,
      link: '/particuliers',
      text: 'Discover our banking solutions designed to support you on a daily basis, secure your savings and finance your personal projects with complete peace of mind.',
    },
    {
      title: 'GE/PMI/PME',
      icon: '🏢',
      color: 'bg-cca-orange',
      pattern: true,
      link: '/',
      text: 'Benefit from banking services designed for businesses to optimize your financial operations and support the growth of your business.',
    },
    {
      title: 'INSTITUTIONALS',
      icon: '🏛️',
      color: 'bg-cca-purple-light',
      pattern: false,
      link: '/',
      text: 'Maximize your impact and financial management with our specialized banking solutions, tailored to the unique needs of public and private institutions.',
    },
  ];
}
