import { NgModule, SecurityContext } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './assistance-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DetailTicketsComponent } from './tickets/detail-tickets/detail-tickets.component';


@NgModule({
  declarations: [
    DetailTicketsComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    ReactiveFormsModule,
    FormsModule,

  ]
})
export class AssistanceModule { }
