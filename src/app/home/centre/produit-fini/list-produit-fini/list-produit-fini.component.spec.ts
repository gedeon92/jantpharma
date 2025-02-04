import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProduitFiniComponent } from './list-produit-fini.component';

describe('ListProduitFiniComponent', () => {
  let component: ListProduitFiniComponent;
  let fixture: ComponentFixture<ListProduitFiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListProduitFiniComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProduitFiniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
