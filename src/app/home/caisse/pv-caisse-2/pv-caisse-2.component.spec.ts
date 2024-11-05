import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvCaisse2Component } from './pv-caisse-2.component';

describe('PvCaisse2Component', () => {
  let component: PvCaisse2Component;
  let fixture: ComponentFixture<PvCaisse2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PvCaisse2Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvCaisse2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
