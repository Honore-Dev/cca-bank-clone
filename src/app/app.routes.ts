import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Individuals } from './pages/individuals/individuals';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'individuals', component: Individuals },
  { path: 'about', component: About },
  { path: 'contact', component: Contact }
];
