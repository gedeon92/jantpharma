import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home/home.component';
import { SidebarComponent } from './home/sidebar/sidebar.component';
import { FooterComponent } from './home/footer/footer.component';
import { NavbarComponent } from './home/navbar/navbar.component';
import { SocketIoConfig, SocketIoModule } from 'ngx-socket-io';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxPrintModule } from 'ngx-print';
import { ListutilisateurComponent } from './parametrage/utilisateur/list-utilisateur/list-utilisateur.component';
import { AddutilisateurComponent } from './parametrage/utilisateur/add-utilisateur/add-utilisateur.component';
import { EditutilisateurComponent } from './parametrage/utilisateur/edit-utilisateur/edit-utilisateur.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListPrivilegeComponent } from './parametrage/privilege/list-privilege/list-privilege.component';
import { AddPrivilegeComponent } from './parametrage/privilege/add-privilege/add-privilege.component';
import { EditPrivilegeComponent } from './parametrage/privilege/edit-privilege/edit-privilege.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AddEntrepriseComponent } from './entreprise/add-entreprise/add-entreprise.component';
import { EditEntrepriseComponent } from './entreprise/edit-entreprise/edit-entreprise.component';
import { ListEntrepriseComponent } from './entreprise/list-entreprise/list-entreprise.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
import { BrowserModule } from '@angular/platform-browser';
import { AddFacturationAssuranceComponent } from './facturation/facturation-assurance/add-facturation-assurance/add-facturation-assurance.component';
import { EditFacturationAssuranceComponent } from './facturation/facturation-assurance/edit-facturation-assurance/edit-facturation-assurance.component';
import { ListFacturationAssuranceComponent } from './facturation/facturation-assurance/list-facturation-assurance/list-facturation-assurance.component';


const config: SocketIoConfig = { url: '', options: { reconnection: false } };


@NgModule({
  declarations: [
    HomeComponent,
    FooterComponent,
    SidebarComponent,
    NavbarComponent,
    ListutilisateurComponent,
    AddutilisateurComponent,
    EditutilisateurComponent,
    ListPrivilegeComponent,
    AddPrivilegeComponent,
    EditPrivilegeComponent,
    AddEntrepriseComponent,
    EditEntrepriseComponent,
    ListEntrepriseComponent,
    AddFacturationAssuranceComponent,
    EditFacturationAssuranceComponent,
    ListFacturationAssuranceComponent,

  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    SocketIoModule.forRoot(config),
    NgxPaginationModule,
    NgxPrintModule,
    ReactiveFormsModule,
    FormsModule,
    NgSelectModule,
    ToastModule,
  ],
  providers: [NgbActiveModal,MessageService]
})
export class HomeModule { }
