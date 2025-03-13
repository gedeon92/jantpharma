import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEntrepotComponent } from './list-entrepot.component';

describe('ListEntrepotComponent', () => {
  let component: ListEntrepotComponent;
  let fixture: ComponentFixture<ListEntrepotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListEntrepotComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEntrepotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
