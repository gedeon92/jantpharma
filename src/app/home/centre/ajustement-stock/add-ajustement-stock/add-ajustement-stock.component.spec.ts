import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAjustementStockComponent } from './add-ajustement-stock.component';

describe('AddAjustementStockComponent', () => {
  let component: AddAjustementStockComponent;
  let fixture: ComponentFixture<AddAjustementStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddAjustementStockComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAjustementStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
