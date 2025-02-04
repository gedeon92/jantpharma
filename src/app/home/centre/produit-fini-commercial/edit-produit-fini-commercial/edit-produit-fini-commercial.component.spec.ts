import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProduitFiniCommercialComponent } from './edit-produit-fini-commercial.component';

describe('EditProduitFiniCommercialComponent', () => {
  let component: EditProduitFiniCommercialComponent;
  let fixture: ComponentFixture<EditProduitFiniCommercialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditProduitFiniCommercialComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProduitFiniCommercialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
