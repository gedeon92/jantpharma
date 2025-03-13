import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAccompteComponent } from './add-accompte.component';

describe('AddAccompteComponent', () => {
  let component: AddAccompteComponent;
  let fixture: ComponentFixture<AddAccompteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAccompteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddAccompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
