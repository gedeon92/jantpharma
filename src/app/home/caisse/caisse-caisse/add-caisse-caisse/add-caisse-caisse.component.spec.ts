import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCaisseCaisseComponent } from './add-caisse-caisse.component';

describe('AddCaisseCaisseComponent', () => {
  let component: AddCaisseCaisseComponent;
  let fixture: ComponentFixture<AddCaisseCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCaisseCaisseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCaisseCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
