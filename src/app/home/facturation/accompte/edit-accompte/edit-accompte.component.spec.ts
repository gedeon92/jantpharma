import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditAccompteComponent } from './edit-accompte.component';

describe('EditAccompteComponent', () => {
  let component: EditAccompteComponent;
  let fixture: ComponentFixture<EditAccompteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditAccompteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditAccompteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
