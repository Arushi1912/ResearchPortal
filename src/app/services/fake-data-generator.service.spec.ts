import { TestBed, inject } from '@angular/core/testing';

import { FakeGeneratorServiceService } from './fake-generator-service.service';

describe('FakeGeneratorServiceService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FakeGeneratorServiceService]
    });
  });

  it('should be created', inject([FakeGeneratorServiceService], (service: FakeGeneratorServiceService) => {
    expect(service).toBeTruthy();
  }));
});
