import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTransactionCompteComponent } from './edit-transaction-compte.component';

describe('EditTransactionCompteComponent', () => {
  let component: EditTransactionCompteComponent;
  let fixture: ComponentFixture<EditTransactionCompteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTransactionCompteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTransactionCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
