import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPvCaisseComponent } from './list-pv-caisse.component';

describe('ListPvCaisseComponent', () => {
  let component: ListPvCaisseComponent;
  let fixture: ComponentFixture<ListPvCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListPvCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListPvCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
