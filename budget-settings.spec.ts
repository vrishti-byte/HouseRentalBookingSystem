import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BudgetSettings } from './budget-settings';

describe('BudgetSettings', () => {
  let component: BudgetSettings;
  let fixture: ComponentFixture<BudgetSettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetSettings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BudgetSettings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
