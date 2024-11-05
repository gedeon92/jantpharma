import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditCaisseSessionComponent } from './edit-caisse-session.component';

describe('EditCaisseSessionComponent', () => {
  let component: EditCaisseSessionComponent;
  let fixture: ComponentFixture<EditCaisseSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditCaisseSessionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCaisseSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
