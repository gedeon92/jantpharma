import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditControleComponent } from './edit-controle.component';

describe('EditControleComponent', () => {
  let component: EditControleComponent;
  let fixture: ComponentFixture<EditControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
