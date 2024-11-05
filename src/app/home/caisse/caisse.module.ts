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


@NgModule({
  declarations: [
    ListCaisseCaisseComponent,
    AddCaisseCaisseComponent,
    EditCaisseCaisseComponent,
    ListCaisseSessionComponent,
    AddCaisseSessionComponent,
    EditCaisseSessionComponent
  ],
  imports: [
    CommonModule,
    CaisseRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class CaisseModule { }
