import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetailControleComponent } from './edit-detail-controle.component';

describe('EditDetailControleComponent', () => {
  let component: EditDetailControleComponent;
  let fixture: ComponentFixture<EditDetailControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDetailControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditDetailControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
