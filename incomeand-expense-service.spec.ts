import { TestBed } from '@angular/core/testing';

import { IncomeandExpenseService } from './incomeand-expense-service';

describe('IncomeandExpenseService', () => {
  let service: IncomeandExpenseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IncomeandExpenseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
