import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRappelComponent } from './edit-rappel.component';

describe('EditRappelComponent', () => {
  let component: EditRappelComponent;
  let fixture: ComponentFixture<EditRappelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditRappelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditRappelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
