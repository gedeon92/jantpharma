import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepenseParAssuranceComponent } from './depense-par-assurance.component';

describe('DepenseParAssuranceComponent', () => {
  let component: DepenseParAssuranceComponent;
  let fixture: ComponentFixture<DepenseParAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepenseParAssuranceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DepenseParAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
