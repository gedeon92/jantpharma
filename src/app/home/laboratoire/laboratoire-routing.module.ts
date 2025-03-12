import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListApprovisionnementComponent } from './approvisionnement/list-approvisionnement/list-approvisionnement.component';

const routes: Routes = [
  { path: '', redirectTo: 'approvisionnement', pathMatch: 'full' },
  { path: 'approvisionnement', component: ListApprovisionnementComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LaboratoireRoutingModule { }
