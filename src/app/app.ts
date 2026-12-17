import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NewsTicker } from './layout/news-ticker/news-ticker';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  imports: [RouterOutlet, NewsTicker, Header, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('cca-bank-clone');
}
