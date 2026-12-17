import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisaBanner } from './visa-banner';

describe('VisaBanner', () => {
  let component: VisaBanner;
  let fixture: ComponentFixture<VisaBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisaBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(VisaBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
