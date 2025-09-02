import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FacturationRoutingModule } from './facturation-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListClientComponent } from './client/list-client/list-client.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddClientComponent } from './client/add-client/add-client.component';
import { EditClientComponent } from './client/edit-client/edit-client.component';
import { ListApprovisionnementComponent } from './approvisionnement/list-approvisionnement/list-approvisionnement.component';
import { AddApprovisionnementComponent } from './approvisionnement/add-approvisionnement/add-approvisionnement.component';
import { EditApprovisionnementComponent } from './approvisionnement/edit-approvisionnement/edit-approvisionnement.component';
import { EditDetailComponent } from './approvisionnement/edit-detail/edit-detail.component';
import { ListMatierePremiereComponent } from './matiere-premiere/list-matiere-premiere/list-matiere-premiere.component';
import { AddMatierePremiereComponent } from './matiere-premiere/add-matiere-premiere/add-matiere-premiere.component';
import { EditMatierePremiereComponent } from './matiere-premiere/edit-matiere-premiere/edit-matiere-premiere.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { ListTypeMatierePremiereComponent } from './type_matiere_premiere/list-type-matiere-premiere/list-type-matiere-premiere.component';
import { AddTypeMatierePremiereComponent } from './type_matiere_premiere/add-type-matiere-premiere/add-type-matiere-premiere.component';
import { EditTypeMatierePremiereComponent } from './type_matiere_premiere/edit-type-matiere-premiere/edit-type-matiere-premiere.component';
import { ListFournisseurComponent } from './fournisseur/list-fournisseur/list-fournisseur.component';
import { AddFournisseurComponent } from './fournisseur/add-fournisseur/add-fournisseur.component';
import { EditFournisseurComponent } from './fournisseur/edit-fournisseur/edit-fournisseur.component';
import { ListCommandeComponent } from './commande/list-commande/list-commande.component';
import { AddCommandeComponent } from './commande/add-commande/add-commande.component';
import { EditCommandeComponent } from './commande/edit-commande/edit-commande.component';
import { DetailsCommandeComponent } from './commande/details-commande/details-commande.component';
import { HistoriqueComponent } from './commande/historique/historique.component';
import { ListProduitFiniCommercialComponent } from './produit-fini-commercial/list-produit-fini-commercial/list-produit-fini-commercial.component';
import { AddProduitFiniCommercialComponent } from './produit-fini-commercial/add-produit-fini-commercial/add-produit-fini-commercial.component';
import { EditProduitFiniCommercialComponent } from './produit-fini-commercial/edit-produit-fini-commercial/edit-produit-fini-commercial.component';
import { AddPrixComponent } from './prix/add-prix/add-prix.component';
import { EditPrixComponent } from './prix/edit-prix/edit-prix.component';
import { ListPrixComponent } from './prix/list-prix/list-prix.component';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ListProduitFiniComponent } from './produit-fini/list-produit-fini/list-produit-fini.component';
import { AddProduitFiniComponent } from './produit-fini/add-produit-fini/add-produit-fini.component';
import { EditProduitFiniComponent } from './produit-fini/edit-produit-fini/edit-produit-fini.component';
import { ListEntrepotComponent } from './entrepot/list-entrepot/list-entrepot.component';
import { AddEntrepotComponent } from './entrepot/add-entrepot/add-entrepot.component';
import { EditEntrepotComponent } from './entrepot/edit-entrepot/edit-entrepot.component';
import { ListTypeEntrepotComponent } from './type-entrepot/list-type-entrepot/list-type-entrepot.component';
import { AddTypeEntrepotComponent } from './type-entrepot/add-type-entrepot/add-type-entrepot.component';
import { EditTypeEntrepotComponent } from './type-entrepot/edit-type-entrepot/edit-type-entrepot.component';
import { BonDeLivraisonComponent } from './commande/bon-de-livraison/bon-de-livraison.component';
import { EditDetailCommandeComponent } from './commande/edit-detail-commande/edit-detail-commande.component';
import { ListTransfertComponent } from './transfert/list-transfert/list-transfert.component';
import { AddTransfertComponent } from './transfert/add-transfert/add-transfert.component';
import { EditTransfertComponent } from './transfert/edit-transfert/edit-transfert.component';
import { ListStockComponent } from './stock/list-stock/list-stock.component';
import { DetailClientComponent } from './/client/detail-client/detail-client.component';
import { AddAccompteComponent } from './accompte/add-accompte/add-accompte.component';
import { NgxPrintModule } from 'ngx-print';
import { ListControleComponent } from './controle/list-controle/list-controle.component';
import { AddControleComponent } from './controle/add-controle/add-controle.component';
import { EditControleComponent } from './controle/edit-controle/edit-controle.component';
import { DetailControleComponent } from './controle/detail-controle/detail-controle.component';
import { AddDetailControleComponent } from './controle/add-detail-controle/add-detail-controle.component';
import { EditDetailControleComponent } from './controle/edit-detail-controle/edit-detail-controle.component';
import { AddAjustementStockComponent } from './ajustement-stock/add-ajustement-stock/add-ajustement-stock.component';
import { AddEntreeSortieComponent } from './ajustement-stock/add-entree-sortie/add-entree-sortie.component';
import { ListEntreeSortieComponent } from './ajustement-stock/list-entree-sortie/list-entree-sortie.component';
import { ButtonModule } from 'primeng/button';
import { PanelModule } from 'primeng/panel';
import { CalendarModule } from 'primeng/calendar';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { PickListModule } from 'primeng/picklist';
import { AddTransactionCompteComponent } from './transaction-compte/add-transaction-compte/add-transaction-compte.component';
import { ListTransactionCompteComponent } from './transaction-compte/list-transaction-compte/list-transaction-compte.component';
import { EditTransactionCompteComponent } from './transaction-compte/edit-transaction-compte/edit-transaction-compte.component';
import { ListCompteComponent } from './transaction-compte/list-compte/list-compte.component';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { DetailsApprovisionnementComponent } from './approvisionnement/details-approvisionnement/details-approvisionnement.component';
import { EditAccompteComponent } from './accompte/edit-accompte/edit-accompte.component';
import { ImportationComponent } from "./approvisionnement/importation/importation.component";
import { ListFacturationAssuranceComponent } from './facturation-assurance/list-facturation-assurance/list-facturation-assurance.component';
import { AddFacturationAssuranceComponent } from './facturation-assurance/add-facturation-assurance/add-facturation-assurance.component';
import { EditFacturationAssuranceComponent } from './facturation-assurance/edit-facturation-assurance/edit-facturation-assurance.component';
import { DetailsFacturationAssuranceComponent } from './facturation-assurance/details-facturation-assurance/details-facturation-assurance.component';
import { FactureAssuranceComponent } from "./facturation-assurance/facture-assurance/facture-assurance.component";
import { TicketCaisseComponent } from './commande/ticket-caisse/ticket-caisse.component';
import { FacturationDashboardComponent } from './facturation-dashboard/facturation-dashboard.component';
import { VenteParMoisComponent } from "./facturation-dashboard/vente-par-mois/vente-par-mois.component";
import { ProduitPlusVenduComponent } from './facturation-dashboard/produit-plus-vendu/produit-plus-vendu.component';
import { DepenseParAssuranceComponent } from './facturation-dashboard/depense-par-assurance/depense-par-assurance.component';
import { ApprovisionnementParMoisComponent } from './facturation-dashboard/approvisionnement-par-mois/approvisionnement-par-mois.component';
@NgModule({
  declarations: [
    ListClientComponent,
    AddClientComponent,
    EditClientComponent,
    ListApprovisionnementComponent,
    AddApprovisionnementComponent,
    EditApprovisionnementComponent,
    EditDetailComponent,
    ListMatierePremiereComponent,
    AddMatierePremiereComponent,
    EditMatierePremiereComponent,
    ListTypeMatierePremiereComponent,
    AddTypeMatierePremiereComponent,
    EditTypeMatierePremiereComponent,
    ListFournisseurComponent,
    AddFournisseurComponent,
    EditFournisseurComponent,
    ListCommandeComponent,
    AddCommandeComponent,
    EditCommandeComponent,
    DetailsCommandeComponent,
    HistoriqueComponent,
    ListProduitFiniCommercialComponent,
    AddProduitFiniCommercialComponent,
    EditProduitFiniCommercialComponent,
    AddPrixComponent,
    EditPrixComponent,
    ListPrixComponent,
    ListProduitFiniComponent,
    AddProduitFiniComponent,
    EditProduitFiniComponent,
    ListEntrepotComponent,
    AddEntrepotComponent,
    EditEntrepotComponent,
    ListTypeEntrepotComponent,
    AddTypeEntrepotComponent,
    EditTypeEntrepotComponent,
    BonDeLivraisonComponent,
    EditDetailCommandeComponent,
    DetailClientComponent,
    ListTransfertComponent,
    AddTransfertComponent,
    EditTransfertComponent,
    ListStockComponent,
    AddAccompteComponent,
    ListControleComponent,
    AddControleComponent,
    EditControleComponent,
    DetailControleComponent,
    AddDetailControleComponent,
    EditDetailControleComponent,
    AddAjustementStockComponent,
    AddEntreeSortieComponent,
    ListEntreeSortieComponent,
    AddTransactionCompteComponent,
    ListTransactionCompteComponent,
    EditTransactionCompteComponent,
    ListCompteComponent,
    EditAccompteComponent,
    DetailsApprovisionnementComponent,
    ImportationComponent,
    ListFacturationAssuranceComponent,
    AddFacturationAssuranceComponent,
    EditFacturationAssuranceComponent,
    DetailsFacturationAssuranceComponent,
    FactureAssuranceComponent,
    TicketCaisseComponent,
    FacturationDashboardComponent,
    VenteParMoisComponent,
    ProduitPlusVenduComponent,
    DepenseParAssuranceComponent,
    ApprovisionnementParMoisComponent
  ],
  imports: [
    CommonModule,
    FacturationRoutingModule,
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    NgSelectModule,
    NgbModalModule,
    ButtonModule,
    PanelModule,
    CalendarModule,
    CardModule,
    TooltipModule,
    CheckboxModule,
    InputTextModule,
    InputNumberModule,
    PickListModule,
    ToggleButtonModule,
    NgxPrintModule,
    // SharedmoduleModule
]
})
export class FacturationModule { }
