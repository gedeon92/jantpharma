import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailRappelComponent } from './detail-rappel.component';

describe('DetailRappelComponent', () => {
  let component: DetailRappelComponent;
  let fixture: ComponentFixture<DetailRappelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailRappelComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailRappelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
