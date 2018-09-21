import { TestBed, inject } from '@angular/core/testing';

import { TeacherDashboardDataService } from './teacher-dashboard-data.service';

describe('TeacherDashboardDataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TeacherDashboardDataService]
    });
  });

  it('should be created', inject([TeacherDashboardDataService], (service: TeacherDashboardDataService) => {
    expect(service).toBeTruthy();
  }));
});
