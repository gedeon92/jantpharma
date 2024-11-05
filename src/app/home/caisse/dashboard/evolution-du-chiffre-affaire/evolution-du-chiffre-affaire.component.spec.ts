import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvolutionDuChiffreAffaireComponent } from './evolution-du-chiffre-affaire.component';

describe('EvolutionDuChiffreAffaireComponent', () => {
  let component: EvolutionDuChiffreAffaireComponent;
  let fixture: ComponentFixture<EvolutionDuChiffreAffaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvolutionDuChiffreAffaireComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EvolutionDuChiffreAffaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
