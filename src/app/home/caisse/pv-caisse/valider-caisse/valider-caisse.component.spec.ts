import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValiderCaisseComponent } from './valider-caisse.component';

describe('ValiderCaisseComponent', () => {
  let component: ValiderCaisseComponent;
  let fixture: ComponentFixture<ValiderCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValiderCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ValiderCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
