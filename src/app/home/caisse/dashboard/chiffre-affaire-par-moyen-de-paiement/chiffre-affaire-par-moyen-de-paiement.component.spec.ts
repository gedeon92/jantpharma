import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChiffreAffaireParMoyenDePaiementComponent } from './chiffre-affaire-par-moyen-de-paiement.component';

describe('ChiffreAffaireParMoyenDePaiementComponent', () => {
  let component: ChiffreAffaireParMoyenDePaiementComponent;
  let fixture: ComponentFixture<ChiffreAffaireParMoyenDePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChiffreAffaireParMoyenDePaiementComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChiffreAffaireParMoyenDePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
