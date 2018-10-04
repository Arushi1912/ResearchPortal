import { TestBed, inject } from '@angular/core/testing';

import { AppliedOffersService } from './applied-offers.service';

describe('AppliedOffersService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AppliedOffersService]
    });
  });

  it('should be created', inject([AppliedOffersService], (service: AppliedOffersService) => {
    expect(service).toBeTruthy();
  }));
});
