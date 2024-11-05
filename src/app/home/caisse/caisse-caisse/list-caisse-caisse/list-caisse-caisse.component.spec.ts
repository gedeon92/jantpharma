import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCaisseCaisseComponent } from './list-caisse-caisse.component';

describe('ListCaisseCaisseComponent', () => {
  let component: ListCaisseCaisseComponent;
  let fixture: ComponentFixture<ListCaisseCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListCaisseCaisseComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCaisseCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
