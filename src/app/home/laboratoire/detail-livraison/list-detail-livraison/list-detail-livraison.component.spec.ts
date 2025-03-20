import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDetailLivraisonComponent } from './list-detail-livraison.component';

describe('ListDetailLivraisonComponent', () => {
  let component: ListDetailLivraisonComponent;
  let fixture: ComponentFixture<ListDetailLivraisonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDetailLivraisonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDetailLivraisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
