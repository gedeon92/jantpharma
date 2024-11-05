import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEntreeSortieComponent } from './list-entree-sortie.component';

describe('ListEntreeSortieComponent', () => {
  let component: ListEntreeSortieComponent;
  let fixture: ComponentFixture<ListEntreeSortieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEntreeSortieComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListEntreeSortieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
