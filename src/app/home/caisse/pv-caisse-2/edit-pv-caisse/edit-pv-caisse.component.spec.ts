import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPvCaisseComponent } from './edit-pv-caisse.component';

describe('EditPvCaisseComponent', () => {
  let component: EditPvCaisseComponent;
  let fixture: ComponentFixture<EditPvCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPvCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditPvCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
