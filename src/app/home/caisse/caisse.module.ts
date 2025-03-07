import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CaisseRoutingModule } from './caisse-routing.module';
import { ListCaisseCaisseComponent } from './caisse-caisse/list-caisse-caisse/list-caisse-caisse.component';
import { AddCaisseCaisseComponent } from './caisse-caisse/add-caisse-caisse/add-caisse-caisse.component';
import { EditCaisseCaisseComponent } from './caisse-caisse/edit-caisse-caisse/edit-caisse-caisse.component';
import { ListCaisseSessionComponent } from './caisse-session/list-caisse-session/list-caisse-session.component';
import { AddCaisseSessionComponent } from './caisse-session/add-caisse-session/add-caisse-session.component';
import { EditCaisseSessionComponent } from './caisse-session/edit-caisse-session/edit-caisse-session.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddCaisseDepenseComponent } from './caisse-depense/add-caisse-depense/add-caisse-depense.component';
import { EditCaisseDepenseComponent } from './caisse-depense/edit-caisse-depense/edit-caisse-depense.component';
import { ListCaisseDepenseComponent } from './caisse-depense/list-caisse-depense/list-caisse-depense.component';


@NgModule({
  declarations: [
    ListCaisseCaisseComponent,
    AddCaisseCaisseComponent,
    EditCaisseCaisseComponent,
    ListCaisseSessionComponent,
    AddCaisseSessionComponent,
    EditCaisseSessionComponent,
    AddCaisseDepenseComponent,
    EditCaisseDepenseComponent,
    ListCaisseDepenseComponent
  ],
  imports: [
    CommonModule,
    CaisseRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class CaisseModule { }
