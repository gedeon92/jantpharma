import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignTextComponent } from './sign-text.component';

describe('SignTextComponent', () => {
  let component: SignTextComponent;
  let fixture: ComponentFixture<SignTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignTextComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SignTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
