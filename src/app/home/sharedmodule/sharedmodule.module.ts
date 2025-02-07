import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedmoduleRoutingModule } from './sharedmodule-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ButtonModule } from 'primeng/button';
import { PanelModule } from 'primeng/panel';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { PickListModule } from 'primeng/picklist';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { NgxPrintModule } from 'ngx-print';
import { ListClientComponent } from '../facturation/client/list-client/list-client.component';
import { AddClientComponent } from '../facturation/client/add-client/add-client.component';
import { EditClientComponent } from '../facturation/client/edit-client/edit-client.component';
import { EditAccompteComponent } from '../facturation/accompte/edit-accompte/edit-accompte.component';
import { AddAccompteComponent } from '../facturation/accompte/add-accompte/add-accompte.component';
import { DetailClientComponent } from '../facturation/client/detail-client/detail-client.component';
import { BonDeLivraisonComponent } from '../facturation/commande/bon-de-livraison/bon-de-livraison.component';


@NgModule({
  declarations: [
    // ListClientComponent,
    // AddClientComponent,
    // EditClientComponent,
    // EditAccompteComponent,
    // AddAccompteComponent,
    // DetailClientComponent,
    // BonDeLivraisonComponent
  ],
  imports: [
    CommonModule,
    SharedmoduleRoutingModule,
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    NgSelectModule,
    NgbModalModule,
    ButtonModule,
    PanelModule,
    CheckboxModule,
    InputTextModule,
    InputNumberModule,
    PickListModule,
    ToggleButtonModule,
    NgxPrintModule,
  ],
  exports :[
    // ListClientComponent,
    // AddClientComponent,
    // EditClientComponent,
    // DetailClientComponent,
    // EditAccompteComponent,
    // AddAccompteComponent,
    // BonDeLivraisonComponent

  ]
})
export class SharedmoduleModule { }
