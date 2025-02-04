import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditProduitFiniComponent } from './edit-produit-fini.component';

describe('EditProduitFiniComponent', () => {
  let component: EditProduitFiniComponent;
  let fixture: ComponentFixture<EditProduitFiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditProduitFiniComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditProduitFiniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
