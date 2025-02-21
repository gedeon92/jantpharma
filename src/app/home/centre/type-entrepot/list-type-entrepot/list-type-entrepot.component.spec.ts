import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTypeEntrepotComponent } from './list-type-entrepot.component';

describe('ListTypeEntrepotComponent', () => {
  let component: ListTypeEntrepotComponent;
  let fixture: ComponentFixture<ListTypeEntrepotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListTypeEntrepotComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListTypeEntrepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
