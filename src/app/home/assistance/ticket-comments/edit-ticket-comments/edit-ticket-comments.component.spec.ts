import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTicketCommentsComponent } from './edit-ticket-comments.component';

describe('EditTicketCommentsComponent', () => {
  let component: EditTicketCommentsComponent;
  let fixture: ComponentFixture<EditTicketCommentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTicketCommentsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTicketCommentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
