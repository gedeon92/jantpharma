import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsPvCaisseComponent } from './details-pv-caisse.component';

describe('DetailsPvCaisseComponent', () => {
  let component: DetailsPvCaisseComponent;
  let fixture: ComponentFixture<DetailsPvCaisseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsPvCaisseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsPvCaisseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
