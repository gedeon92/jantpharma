import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListControleComponent } from './list-controle.component';

describe('ListControleComponent', () => {
  let component: ListControleComponent;
  let fixture: ComponentFixture<ListControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
