import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTransformationComponent } from './add-transformation.component';

describe('AddTransformationComponent', () => {
  let component: AddTransformationComponent;
  let fixture: ComponentFixture<AddTransformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTransformationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddTransformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
