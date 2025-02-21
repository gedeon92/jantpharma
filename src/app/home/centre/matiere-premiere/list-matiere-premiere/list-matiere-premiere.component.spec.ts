import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListMatierePremiereComponent } from './list-matiere-premiere.component';

describe('ListMatierePremiereComponent', () => {
  let component: ListMatierePremiereComponent;
  let fixture: ComponentFixture<ListMatierePremiereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListMatierePremiereComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListMatierePremiereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
