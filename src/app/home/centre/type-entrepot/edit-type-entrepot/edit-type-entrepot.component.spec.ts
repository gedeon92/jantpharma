import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTypeEntrepotComponent } from './edit-type-entrepot.component';

describe('EditTypeEntrepotComponent', () => {
  let component: EditTypeEntrepotComponent;
  let fixture: ComponentFixture<EditTypeEntrepotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTypeEntrepotComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTypeEntrepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
