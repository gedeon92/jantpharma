import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCaisseSessionComponent } from './add-caisse-session.component';

describe('AddCaisseSessionComponent', () => {
  let component: AddCaisseSessionComponent;
  let fixture: ComponentFixture<AddCaisseSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddCaisseSessionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCaisseSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
