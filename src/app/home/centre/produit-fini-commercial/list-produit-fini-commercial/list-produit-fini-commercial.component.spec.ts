import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProduitFiniCommercialComponent } from './list-produit-fini-commercial.component';

describe('ListProduitFiniCommercialComponent', () => {
  let component: ListProduitFiniCommercialComponent;
  let fixture: ComponentFixture<ListProduitFiniCommercialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListProduitFiniCommercialComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProduitFiniCommercialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
