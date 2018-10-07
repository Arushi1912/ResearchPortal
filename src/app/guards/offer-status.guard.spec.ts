import { TestBed, async, inject } from '@angular/core/testing';

import { OfferStatusGuard } from './offer-status.guard';

describe('OfferStatusGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OfferStatusGuard]
    });
  });

  it('should ...', inject([OfferStatusGuard], (guard: OfferStatusGuard) => {
    expect(guard).toBeTruthy();
  }));
});
