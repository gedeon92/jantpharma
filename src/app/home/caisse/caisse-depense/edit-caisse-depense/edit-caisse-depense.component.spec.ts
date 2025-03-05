import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCaisseDepenseComponent } from './edit-caisse-depense.component';

describe('EditCaisseDepenseComponent', () => {
  let component: EditCaisseDepenseComponent;
  let fixture: ComponentFixture<EditCaisseDepenseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditCaisseDepenseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCaisseDepenseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
