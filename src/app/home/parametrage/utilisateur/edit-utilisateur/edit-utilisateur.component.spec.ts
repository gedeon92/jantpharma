import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditutilisateurComponent } from './edit-utilisateur.component';

describe('EditutilisateurComponent', () => {
  let component: EditutilisateurComponent;
  let fixture: ComponentFixture<EditutilisateurComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditutilisateurComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditutilisateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
