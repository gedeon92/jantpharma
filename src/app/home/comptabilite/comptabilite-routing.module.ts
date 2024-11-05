import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListChequeComponent } from './cheque/list-cheque/list-cheque.component';
import { routeGuardGuard } from '../../guard/route/route-guard.guard';

const routes: Routes = [
  { path: "", redirectTo: "cheque", pathMatch: "full" },
  { path: "cheque", component: ListChequeComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ComptabiliteRoutingModule { }
