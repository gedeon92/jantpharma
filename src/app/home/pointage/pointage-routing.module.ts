import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PointageComponent } from './pointage/pointage.component';
import { EquipeComponent } from './equipe/equipe.component';
import { DashbaordComponent } from './dashbaord/dashbaord.component';
import { routeGuardGuard } from '../../guard/route/route-guard.guard';

const routes: Routes = [
  { path: "", component: PointageComponent },
  { path: "equipe", component: EquipeComponent,canActivate:[routeGuardGuard] },
  { path: "dashboard", component: DashbaordComponent ,canActivate:[routeGuardGuard]},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PointageRoutingModule { }
