import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitPlusVenduComponent } from './produit-plus-vendu.component';

describe('ProduitPlusVenduComponent', () => {
  let component: ProduitPlusVenduComponent;
  let fixture: ComponentFixture<ProduitPlusVenduComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitPlusVenduComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProduitPlusVenduComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
