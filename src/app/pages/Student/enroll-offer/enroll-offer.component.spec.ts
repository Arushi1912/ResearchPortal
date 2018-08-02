import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollOfferComponent } from './enroll-offer.component';

describe('EnrollOfferComponent', () => {
  let component: EnrollOfferComponent;
  let fixture: ComponentFixture<EnrollOfferComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EnrollOfferComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrollOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
