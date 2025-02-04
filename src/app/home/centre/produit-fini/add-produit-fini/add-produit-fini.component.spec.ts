import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProduitFiniComponent } from './add-produit-fini.component';

describe('AddProduitFiniComponent', () => {
  let component: AddProduitFiniComponent;
  let fixture: ComponentFixture<AddProduitFiniComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddProduitFiniComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddProduitFiniComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
