import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetailCommandeComponent } from './edit-detail-commande.component';

describe('EditDetailCommandeComponent', () => {
  let component: EditDetailCommandeComponent;
  let fixture: ComponentFixture<EditDetailCommandeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditDetailCommandeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDetailCommandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
