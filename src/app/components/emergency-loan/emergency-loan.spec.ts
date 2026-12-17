import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmergencyLoan } from './emergency-loan';

describe('EmergencyLoan', () => {
  let component: EmergencyLoan;
  let fixture: ComponentFixture<EmergencyLoan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergencyLoan],
    }).compileComponents();

    fixture = TestBed.createComponent(EmergencyLoan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
