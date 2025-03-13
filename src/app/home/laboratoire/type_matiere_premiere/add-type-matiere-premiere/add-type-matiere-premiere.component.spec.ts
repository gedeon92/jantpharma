import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTypeMatierePremiereComponent } from './add-type-matiere-premiere.component';

describe('AddTypeMatierePremiereComponent', () => {
  let component: AddTypeMatierePremiereComponent;
  let fixture: ComponentFixture<AddTypeMatierePremiereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTypeMatierePremiereComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddTypeMatierePremiereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
