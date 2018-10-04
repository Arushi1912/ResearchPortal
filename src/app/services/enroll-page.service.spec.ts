import { TestBed, inject } from '@angular/core/testing';

import { EnrollPageService } from './enroll-page.service';

describe('EnrollPageService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EnrollPageService]
    });
  });

  it('should be created', inject([EnrollPageService], (service: EnrollPageService) => {
    expect(service).toBeTruthy();
  }));
});
