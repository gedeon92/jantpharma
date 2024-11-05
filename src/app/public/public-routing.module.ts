import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConfirmInvitationComponent } from './confirm-invitation/confirm-invitation.component';
import { DeconnexionComponent } from './deconnexion/deconnexion.component';
import { LoginComponent } from './login/login.component';
import { StartComponent } from './start/start.component';
import { AccueilComponent } from './accueil/accueil.component';

const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "login" },
  { path: "accueil", component: AccueilComponent },
  { path: "login", component: LoginComponent },
  { path: "deconnexion", component: DeconnexionComponent },
  { path: "confirm_invitation", component: ConfirmInvitationComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }
