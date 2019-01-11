import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApproveOffersComponent } from './approve-offers.component';

describe('ApproveOffersComponent', () => {
  let component: ApproveOffersComponent;
  let fixture: ComponentFixture<ApproveOffersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ApproveOffersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApproveOffersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
