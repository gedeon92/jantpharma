import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRappelComponent } from './list-rappel.component';

describe('ListRappelComponent', () => {
  let component: ListRappelComponent;
  let fixture: ComponentFixture<ListRappelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListRappelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListRappelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
