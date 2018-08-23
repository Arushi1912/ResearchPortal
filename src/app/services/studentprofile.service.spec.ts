import { TestBed, inject } from '@angular/core/testing';

import { StudentprofileService } from './studentprofile.service';

describe('StudentprofileService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StudentprofileService]
    });
  });

  it('should be created', inject([StudentprofileService], (service: StudentprofileService) => {
    expect(service).toBeTruthy();
  }));
});
