import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProduitFiniCommercialComponent } from './add-produit-fini-commercial.component';

describe('AddProduitFiniCommercialComponent', () => {
  let component: AddProduitFiniCommercialComponent;
  let fixture: ComponentFixture<AddProduitFiniCommercialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddProduitFiniCommercialComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddProduitFiniCommercialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
