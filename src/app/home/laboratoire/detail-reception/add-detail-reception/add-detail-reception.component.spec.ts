import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDetailReceptionComponent } from './add-detail-reception.component';

describe('AddDetailReceptionComponent', () => {
  let component: AddDetailReceptionComponent;
  let fixture: ComponentFixture<AddDetailReceptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDetailReceptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddDetailReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
