import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTypeEntrepotComponent } from './add-type-entrepot.component';

describe('AddTypeEntrepotComponent', () => {
  let component: AddTypeEntrepotComponent;
  let fixture: ComponentFixture<AddTypeEntrepotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddTypeEntrepotComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTypeEntrepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
