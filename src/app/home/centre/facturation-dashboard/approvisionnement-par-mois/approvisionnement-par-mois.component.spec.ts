import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementParMoisComponent } from './approvisionnement-par-mois.component';

describe('ApprovisionnementParMoisComponent', () => {
  let component: ApprovisionnementParMoisComponent;
  let fixture: ComponentFixture<ApprovisionnementParMoisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovisionnementParMoisComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApprovisionnementParMoisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
