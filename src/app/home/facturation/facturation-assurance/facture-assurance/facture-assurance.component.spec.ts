import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactureAssuranceComponent } from './facture-assurance.component';

describe('FactureAssuranceComponent', () => {
  let component: FactureAssuranceComponent;
  let fixture: ComponentFixture<FactureAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FactureAssuranceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FactureAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
