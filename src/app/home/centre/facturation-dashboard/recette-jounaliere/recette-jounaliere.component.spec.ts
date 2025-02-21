import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecetteJounaliereComponent } from './recette-jounaliere.component';

describe('RecetteJounaliereComponent', () => {
  let component: RecetteJounaliereComponent;
  let fixture: ComponentFixture<RecetteJounaliereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecetteJounaliereComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RecetteJounaliereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
