import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditModePaiementComponent } from './edit-mode-paiement.component';

describe('EditModePaiementComponent', () => {
  let component: EditModePaiementComponent;
  let fixture: ComponentFixture<EditModePaiementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditModePaiementComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditModePaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
