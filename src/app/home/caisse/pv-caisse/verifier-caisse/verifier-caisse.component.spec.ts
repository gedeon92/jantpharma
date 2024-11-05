import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifierCaisseComponent } from './verifier-caisse.component';

describe('VerifierCaisseComponent', () => {
  let component: VerifierCaisseComponent;
  let fixture: ComponentFixture<VerifierCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerifierCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VerifierCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
