import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  programmes = [
    { name: 'Woman Banking', desc: 'Services bancaires dédiés aux femmes.' },
    { name: 'Student Banking', desc: 'Solutions pour la vie étudiante et la transition professionnelle.' },
    { name: 'Gisele Success', desc: 'Solutions pour votre réussite professionnelle.' },
    { name: 'Diaspora Banking', desc: 'Services pour les Camerounais résidant à l\'étranger.' },
    { name: 'China Desk', desc: 'Votre passerelle bancaire entre la Chine et le Cameroun.' },
  ];
}
