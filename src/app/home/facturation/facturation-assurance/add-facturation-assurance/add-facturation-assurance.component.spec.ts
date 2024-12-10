import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFacturationAssuranceComponent } from './add-facturation-assurance.component';

describe('AddFacturationAssuranceComponent', () => {
  let component: AddFacturationAssuranceComponent;
  let fixture: ComponentFixture<AddFacturationAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddFacturationAssuranceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddFacturationAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
