import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCaisseDepenseComponent } from './add-caisse-depense.component';

describe('AddCaisseDepenseComponent', () => {
  let component: AddCaisseDepenseComponent;
  let fixture: ComponentFixture<AddCaisseDepenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCaisseDepenseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCaisseDepenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
