import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDetailReceptionComponent } from './list-detail-reception.component';

describe('ListDetailReceptionComponent', () => {
  let component: ListDetailReceptionComponent;
  let fixture: ComponentFixture<ListDetailReceptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDetailReceptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDetailReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
