import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routeGuardGuard } from '../../guard/route/route-guard.guard';
import { ListTransformationComponent } from './transformation/list-transformation/list-transformation.component';
import { ListTransfertComponent } from './transfert/list-transfert/list-transfert.component';

const routes: Routes = [
  { path: '', redirectTo: 'transformation', pathMatch: 'full'},
  { path: 'transformation', component: ListTransformationComponent , canActivate :[routeGuardGuard] },
  { path: 'transfert', component: ListTransfertComponent , canActivate :[routeGuardGuard] },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductionRoutingModule { }
