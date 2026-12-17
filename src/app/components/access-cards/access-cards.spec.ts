import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessCards } from './access-cards';

describe('AccessCards', () => {
  let component: AccessCards;
  let fixture: ComponentFixture<AccessCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessCards],
    }).compileComponents();

    fixture = TestBed.createComponent(AccessCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
