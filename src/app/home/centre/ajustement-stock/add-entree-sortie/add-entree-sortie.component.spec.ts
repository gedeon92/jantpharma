import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEntreeSortieComponent } from './add-entree-sortie.component';

describe('AddEntreeSortieComponent', () => {
  let component: AddEntreeSortieComponent;
  let fixture: ComponentFixture<AddEntreeSortieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEntreeSortieComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddEntreeSortieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
