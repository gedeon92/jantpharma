import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemApprovisionnementComponent } from './item-approvisionnement.component';

describe('ItemApprovisionnementComponent', () => {
  let component: ItemApprovisionnementComponent;
  let fixture: ComponentFixture<ItemApprovisionnementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ItemApprovisionnementComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemApprovisionnementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
