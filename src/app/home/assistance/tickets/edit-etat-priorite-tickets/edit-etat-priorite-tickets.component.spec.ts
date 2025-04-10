import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEtatPrioriteTicketsComponent } from './edit-etat-priorite-tickets.component';

describe('EditEtatPrioriteTicketsComponent', () => {
  let component: EditEtatPrioriteTicketsComponent;
  let fixture: ComponentFixture<EditEtatPrioriteTicketsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditEtatPrioriteTicketsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEtatPrioriteTicketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
