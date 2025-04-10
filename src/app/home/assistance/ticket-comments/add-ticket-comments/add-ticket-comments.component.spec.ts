import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTicketCommentsComponent } from './add-ticket-comments.component';

describe('AddTicketCommentsComponent', () => {
  let component: AddTicketCommentsComponent;
  let fixture: ComponentFixture<AddTicketCommentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTicketCommentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTicketCommentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
