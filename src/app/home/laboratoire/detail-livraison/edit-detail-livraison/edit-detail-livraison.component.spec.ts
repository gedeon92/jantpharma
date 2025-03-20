import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetailLivraisonComponent } from './edit-detail-livraison.component';

describe('EditDetailLivraisonComponent', () => {
  let component: EditDetailLivraisonComponent;
  let fixture: ComponentFixture<EditDetailLivraisonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDetailLivraisonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDetailLivraisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
