import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCaisseDepenseComponent } from './list-caisse-depense.component';

describe('ListCaisseDepenseComponent', () => {
  let component: ListCaisseDepenseComponent;
  let fixture: ComponentFixture<ListCaisseDepenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListCaisseDepenseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCaisseDepenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
