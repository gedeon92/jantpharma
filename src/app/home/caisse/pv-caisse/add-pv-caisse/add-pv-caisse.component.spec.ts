import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPvCaisseComponent } from './add-pv-caisse.component';

describe('AddPvCaisseComponent', () => {
  let component: AddPvCaisseComponent;
  let fixture: ComponentFixture<AddPvCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPvCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddPvCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
