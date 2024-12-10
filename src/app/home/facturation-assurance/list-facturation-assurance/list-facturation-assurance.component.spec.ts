import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFacturationAssuranceComponent } from './list-facturation-assurance.component';

describe('ListFacturationAssuranceComponent', () => {
  let component: ListFacturationAssuranceComponent;
  let fixture: ComponentFixture<ListFacturationAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListFacturationAssuranceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListFacturationAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
