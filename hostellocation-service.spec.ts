import { TestBed } from '@angular/core/testing';

import { HostellocationService } from './hostellocation-service';

describe('HostellocationService', () => {
  let service: HostellocationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HostellocationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
