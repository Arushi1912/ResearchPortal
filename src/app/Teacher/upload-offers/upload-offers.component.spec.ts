import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadOffersComponent } from './upload-offers.component';

describe('UploadOffersComponent', () => {
  let component: UploadOffersComponent;
  let fixture: ComponentFixture<UploadOffersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UploadOffersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadOffersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
