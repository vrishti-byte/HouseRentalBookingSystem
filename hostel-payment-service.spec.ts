import { TestBed } from '@angular/core/testing';

import { HostelPaymentService } from './hostel-payment-service';

describe('HostelPaymentService', () => {
  let service: HostelPaymentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HostelPaymentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
