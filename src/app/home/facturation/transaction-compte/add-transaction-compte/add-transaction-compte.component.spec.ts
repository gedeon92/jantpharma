import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTransactionCompteComponent } from './add-transaction-compte.component';

describe('AddTransactionCompteComponent', () => {
  let component: AddTransactionCompteComponent;
  let fixture: ComponentFixture<AddTransactionCompteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddTransactionCompteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTransactionCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
