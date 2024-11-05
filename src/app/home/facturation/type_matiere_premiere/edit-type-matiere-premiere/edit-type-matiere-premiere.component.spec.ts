import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTypeMatierePremiereComponent } from './edit-type-matiere-premiere.component';

describe('EditTypeMatierePremiereComponent', () => {
  let component: EditTypeMatierePremiereComponent;
  let fixture: ComponentFixture<EditTypeMatierePremiereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTypeMatierePremiereComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditTypeMatierePremiereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
