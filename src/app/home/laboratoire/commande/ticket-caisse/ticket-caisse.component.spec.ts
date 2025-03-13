import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketCaisseComponent } from './ticket-caisse.component';

describe('TicketCaisseComponent', () => {
  let component: TicketCaisseComponent;
  let fixture: ComponentFixture<TicketCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TicketCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
