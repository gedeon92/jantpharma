import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTransactionCompteComponent } from './list-transaction-compte.component';

describe('ListTransactionCompteComponent', () => {
  let component: ListTransactionCompteComponent;
  let fixture: ComponentFixture<ListTransactionCompteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListTransactionCompteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListTransactionCompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
