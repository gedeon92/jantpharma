import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddRappelComponent } from './add-rappel.component';

describe('AddRappelComponent', () => {
  let component: AddRappelComponent;
  let fixture: ComponentFixture<AddRappelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddRappelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddRappelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
