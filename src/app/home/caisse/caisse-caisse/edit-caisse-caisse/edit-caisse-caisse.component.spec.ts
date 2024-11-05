import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCaisseCaisseComponent } from './edit-caisse-caisse.component';

describe('EditCaisseCaisseComponent', () => {
  let component: EditCaisseCaisseComponent;
  let fixture: ComponentFixture<EditCaisseCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditCaisseCaisseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCaisseCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
