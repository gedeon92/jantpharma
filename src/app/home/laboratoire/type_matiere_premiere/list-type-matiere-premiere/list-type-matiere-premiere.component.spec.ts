import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListTypeMatierePremiereComponent } from './list-type-matiere-premiere.component';

describe('ListTypeMatierePremiereComponent', () => {
  let component: ListTypeMatierePremiereComponent;
  let fixture: ComponentFixture<ListTypeMatierePremiereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListTypeMatierePremiereComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListTypeMatierePremiereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
