import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddControleComponent } from './add-controle.component';

describe('AddControleComponent', () => {
  let component: AddControleComponent;
  let fixture: ComponentFixture<AddControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
