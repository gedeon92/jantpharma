import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PointageRoutingModule } from './pointage-routing.module';
import { FullCalendarModule } from '@fullcalendar/angular';
import { EquipeComponent } from './equipe/equipe.component';
import { PointageComponent } from './pointage/pointage.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DashbaordComponent } from './dashbaord/dashbaord.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { InviteUserComponent } from './invite-user/invite-user.component';


@NgModule({
  declarations: [
    EquipeComponent,
    PointageComponent,
    DashbaordComponent,
    InviteUserComponent
  ],
  imports: [
    CommonModule,
    PointageRoutingModule,
    FullCalendarModule,
    RouterLinkActive,
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule
  ]
})
export class PointageModule { }
