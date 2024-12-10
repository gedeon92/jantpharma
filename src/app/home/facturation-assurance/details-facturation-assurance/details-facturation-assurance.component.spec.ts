import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFacturationAssuranceComponent } from './details-facturation-assurance.component';

describe('DetailsFacturationAssuranceComponent', () => {
  let component: DetailsFacturationAssuranceComponent;
  let fixture: ComponentFixture<DetailsFacturationAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFacturationAssuranceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFacturationAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
