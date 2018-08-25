import { TestBed, inject } from '@angular/core/testing';

import { TeacherOfferDetailsService } from './teacher-offer-details.service';

describe('TeacherOfferDetailsService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TeacherOfferDetailsService]
    });
  });

  it('should be created', inject([TeacherOfferDetailsService], (service: TeacherOfferDetailsService) => {
    expect(service).toBeTruthy();
  }));
});
