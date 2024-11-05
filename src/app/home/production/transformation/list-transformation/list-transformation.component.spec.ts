import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTransformationComponent } from './list-transformation.component';

describe('ListTransformationComponent', () => {
  let component: ListTransformationComponent;
  let fixture: ComponentFixture<ListTransformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTransformationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListTransformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
