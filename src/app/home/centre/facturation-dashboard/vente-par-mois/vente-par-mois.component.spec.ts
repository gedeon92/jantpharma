import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VenteParMoisComponent } from './vente-par-mois.component';

describe('VenteParMoisComponent', () => {
  let component: VenteParMoisComponent;
  let fixture: ComponentFixture<VenteParMoisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VenteParMoisComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VenteParMoisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
