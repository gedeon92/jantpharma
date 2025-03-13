import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDetailControleComponent } from './add-detail-controle.component';

describe('AddDetailControleComponent', () => {
  let component: AddDetailControleComponent;
  let fixture: ComponentFixture<AddDetailControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDetailControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddDetailControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
