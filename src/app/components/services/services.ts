import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.css',
  templateUrl: './services.html',
})
export class Services {
  items = [
    { icon: '🏦', title: 'PERSONAL ACCOUNTS', text: 'A range of banking services tailored to your needs to grow your funds and ensure their security.' },
    { icon: '📍', title: 'BRANCH NETWORK AND GAB', text: 'We are present in 10 regions of Cameroon: Branch network & GAB network' },
    { icon: '💼', title: 'BUSINESS ACCOUNTS', text: 'Guaranteed results through flexible conditions and personalized advice' },
    { icon: '💸', title: 'MONEY TRANSFER', text: 'Our fast, secure and affordable money transfer solutions.' },
    { icon: '💳', title: 'DEBIT CARDS', text: 'Choose the card that suits you and make your life easier!' },
    { icon: '❓', title: 'WHO CAN BE A CLIENT?', text: 'What are the benefits of being a client at Crédit Communautaire d\'Afrique?' },
  ];
}
