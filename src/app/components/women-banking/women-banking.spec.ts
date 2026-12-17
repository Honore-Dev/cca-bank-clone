import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WomenBanking } from './women-banking';

describe('WomenBanking', () => {
  let component: WomenBanking;
  let fixture: ComponentFixture<WomenBanking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WomenBanking],
    }).compileComponents();

    fixture = TestBed.createComponent(WomenBanking);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
