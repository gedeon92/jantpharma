import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepartitionDuChiffreAffaireParMoyenDePaiementComponent } from './repartition-du-chiffre-affaire-par-moyen-de-paiement.component';

describe('RepartitionDuChiffreAffaireParMoyenDePaiementComponent', () => {
  let component: RepartitionDuChiffreAffaireParMoyenDePaiementComponent;
  let fixture: ComponentFixture<RepartitionDuChiffreAffaireParMoyenDePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepartitionDuChiffreAffaireParMoyenDePaiementComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RepartitionDuChiffreAffaireParMoyenDePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
