import { TestBed } from '@angular/core/testing';

import { HosteloptionService } from './hosteloption-service';

describe('HosteloptionService', () => {
  let service: HosteloptionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HosteloptionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
