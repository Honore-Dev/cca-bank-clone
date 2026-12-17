import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-news-ticker',
  styleUrl: './news-ticker.css',
  templateUrl: './news-ticker.html',
})
export class NewsTicker {
  news = [
    'Economic Business Awards: CCA Bank Wins the Award for Best Enterprise in the Banking Sector',
    'CCA-Bank kicks off 2026 with a strategic move into leasing solutions',
    'CCA-BANK promotes its offerings dedicated to the diaspora at the Back to Africa Forum in Paris',
  ];
}
