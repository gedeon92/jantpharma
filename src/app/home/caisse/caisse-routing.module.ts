import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ListPvCaisseComponent } from './pv-caisse/list-pv-caisse/list-pv-caisse.component';
import { ListModePaiementComponent } from './modePaiement/list-mode-paiement/list-mode-paiement.component';
import { SignTextComponent } from './sign-text/sign-text.component';
import { routeGuardGuard } from '../../guard/route/route-guard.guard';
import { ListCaisseSessionComponent } from './caisse-session/list-caisse-session/list-caisse-session.component';
import { ListCaisseCaisseComponent } from './caisse-caisse/list-caisse-caisse/list-caisse-caisse.component';
import { PvCaisse2Component } from './pv-caisse-2/pv-caisse-2.component';

const routes: Routes = [
  { path: '', redirectTo: 'pv', pathMatch: 'full'},
  { path: 'pv', component: ListPvCaisseComponent , canActivate :[routeGuardGuard] },
  { path: 'mode_paiement', component: ListModePaiementComponent ,canActivate :[routeGuardGuard] },
  { path: 'dashboard', component: DashboardComponent,canActivate :[routeGuardGuard] },
  { path: 'session', component: ListCaisseSessionComponent,canActivate :[routeGuardGuard] },
  { path: 'caisse', component: ListCaisseCaisseComponent,canActivate :[routeGuardGuard] },
  { path: 'ma_caisse', component: PvCaisse2Component,canActivate :[routeGuardGuard] },
  { path: 'sign', component: SignTextComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CaisseRoutingModule { }
