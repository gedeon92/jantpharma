import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddModePaiementComponent } from './add-mode-paiement.component';

describe('AddModePaiementComponent', () => {
  let component: AddModePaiementComponent;
  let fixture: ComponentFixture<AddModePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddModePaiementComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddModePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
