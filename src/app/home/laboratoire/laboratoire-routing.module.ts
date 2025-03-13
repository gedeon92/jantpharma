import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListApprovisionnementComponent } from './approvisionnement/list-approvisionnement/list-approvisionnement.component';
import { ListClientComponent } from './client/list-client/list-client.component';
import { routeGuardGuard } from '../../guard/route/route-guard.guard';
import { DetailClientComponent } from './client/detail-client/detail-client.component';
import { ListMatierePremiereComponent } from './matiere-premiere/list-matiere-premiere/list-matiere-premiere.component';
import { ListTypeMatierePremiereComponent } from './type_matiere_premiere/list-type-matiere-premiere/list-type-matiere-premiere.component';
import { ListFournisseurComponent } from './fournisseur/list-fournisseur/list-fournisseur.component';
import { ListEntrepotComponent } from './entrepot/list-entrepot/list-entrepot.component';
import { ListTypeEntrepotComponent } from '../facturation/type-entrepot/list-type-entrepot/list-type-entrepot.component';
import { ListCommandeComponent } from './commande/list-commande/list-commande.component';
import { ListStockComponent } from './stock/list-stock/list-stock.component';
import { ListControleComponent } from './controle/list-controle/list-controle.component';
import { DetailControleComponent } from './controle/detail-controle/detail-controle.component';
import { FacturationDashboardComponent } from './facturation-dashboard/facturation-dashboard.component';

const routes: Routes = [
    { path: '', redirectTo: 'vente', pathMatch: 'full'},
    { path: 'client', component: ListClientComponent , canActivate :[routeGuardGuard] },
    { path: 'client/:id_client', component: DetailClientComponent , canActivate :[routeGuardGuard] },
    { path: 'produit', component: ListMatierePremiereComponent , canActivate :[routeGuardGuard] },
    { path: 'approvisionnement', component: ListApprovisionnementComponent , canActivate :[routeGuardGuard] },
    { path: 'produit', component: ListMatierePremiereComponent , canActivate :[routeGuardGuard] },
    { path: 'produit/type_produit', component: ListTypeMatierePremiereComponent , canActivate :[routeGuardGuard] },
    { path: 'produit/fournisseur', component: ListFournisseurComponent , canActivate :[routeGuardGuard] },
    { path: 'produit/entrepot', component: ListEntrepotComponent , canActivate :[routeGuardGuard] },
    { path: 'produit/entrepot/categorie', component: ListTypeEntrepotComponent , canActivate :[routeGuardGuard] },
    { path: 'vente', component: ListCommandeComponent , canActivate :[routeGuardGuard] },
    // { path: 'vente/produit', component: ListProduitFiniCommercialComponent , canActivate :[routeGuardGuard] },
    // { path: 'vente/produit/prix', component: ListPrixComponent , canActivate :[routeGuardGuard] },
    // { path: 'vente/produit/categorie', component: ListProduitFiniComponent , canActivate :[routeGuardGuard] },
    // { path: 'transfert', component: ListTransfertComponent , canActivate :[routeGuardGuard] },
    { path: 'stock', component: ListStockComponent , canActivate :[routeGuardGuard] },
    { path: 'controle', component: ListControleComponent , canActivate :[routeGuardGuard] },
    { path: 'controle/:id_controle', component: DetailControleComponent , canActivate :[routeGuardGuard] },
    // { path: 'compte', component: ListCompteComponent , canActivate :[routeGuardGuard] },
    // { path: 'entree_sortie', component: AddEntreeSortieComponent , canActivate :[routeGuardGuard] },
    // { path: 'assurance', component: ListFacturationAssuranceComponent , canActivate :[routeGuardGuard] },
    // { path: 'assurance/:id_assurance', component: DetailsFacturationAssuranceComponent , canActivate :[routeGuardGuard] },
    { path: 'dashboard', component: FacturationDashboardComponent , canActivate :[routeGuardGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LaboratoireRoutingModule { }
