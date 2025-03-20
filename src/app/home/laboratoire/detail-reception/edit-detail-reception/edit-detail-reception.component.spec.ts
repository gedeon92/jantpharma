import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetailReceptionComponent } from './edit-detail-reception.component';

describe('EditDetailReceptionComponent', () => {
  let component: EditDetailReceptionComponent;
  let fixture: ComponentFixture<EditDetailReceptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDetailReceptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDetailReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
