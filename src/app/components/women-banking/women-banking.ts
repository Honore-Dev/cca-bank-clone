import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-women-banking',
  styleUrl: './women-banking.css',
  templateUrl: './women-banking.html',
})
export class WomenBanking {
  accounts = ['Current Account (Individual)', 'Individual Savings Account', 'Business Account'];
}
