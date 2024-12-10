import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFacturationAssuranceComponent } from './edit-facturation-assurance.component';

describe('EditFacturationAssuranceComponent', () => {
  let component: EditFacturationAssuranceComponent;
  let fixture: ComponentFixture<EditFacturationAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditFacturationAssuranceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditFacturationAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
