import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCaisseSessionComponent } from './list-caisse-session.component';

describe('ListCaisseSessionComponent', () => {
  let component: ListCaisseSessionComponent;
  let fixture: ComponentFixture<ListCaisseSessionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListCaisseSessionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCaisseSessionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
