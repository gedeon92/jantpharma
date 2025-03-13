import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailControleComponent } from './detail-controle.component';

describe('DetailControleComponent', () => {
  let component: DetailControleComponent;
  let fixture: ComponentFixture<DetailControleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailControleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailControleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
