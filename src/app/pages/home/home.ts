import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { AccessCards } from '../../components/access-cards/access-cards';
import { Services } from '../../components/services/services';
import { VisaBanner } from '../../components/visa-banner/visa-banner';
import { EmergencyLoan } from '../../components/emergency-loan/emergency-loan';
import { Insight } from '../../components/insight/insight';
import { WomenBanking } from '../../components/women-banking/women-banking';


@Component({
  imports: [Hero, AccessCards, Services, VisaBanner, EmergencyLoan, Insight, WomenBanking],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
