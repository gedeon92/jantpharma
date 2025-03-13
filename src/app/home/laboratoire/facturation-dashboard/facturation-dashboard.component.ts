import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../service/laboratoire/laboratoire.service';
import { VenteParMoisComponent } from './vente-par-mois/vente-par-mois.component';
import { ProduitPlusVenduComponent } from './produit-plus-vendu/produit-plus-vendu.component';
import { ApprovisionnementParMoisComponent } from './approvisionnement-par-mois/approvisionnement-par-mois.component';


@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,VenteParMoisComponent,ProduitPlusVenduComponent,ApprovisionnementParMoisComponent],
  selector: 'app-facturation-dashboard',
  templateUrl: './facturation-dashboard.component.html',
  styleUrl: './facturation-dashboard.component.scss'
})
export class FacturationDashboardComponent implements OnInit {
  stat_changed = false;
  filter: any = {
    date_debut: moment().startOf('y').format('YYYY-MM-DD'),
    date_fin: moment().endOf('y').format('YYYY-MM-DD'),
    id_entreprise: this.api.current_entreprise.id_entreprise,
    changed: false
  }
  loading_get_commande = false;
  loading_get_approvisionnement = false;
  les_approvisionnement: any = [];
  constructor(private api: LaboratoireService, public api1:ApiService) {

  }
  ngOnInit(): void {
    this.get_commande()
    this.get_approvisionnement();
  }

  date_period_reset() {
    this.filter.date_debut = moment().startOf('y').format('YYYY-MM-DD');
    this.filter.date_fin = moment().endOf('y').format('YYYY-MM-DD');
    this.get_commande()
    this.get_approvisionnement()
    // this.date_change(true);
  }

  date_change() {
    // this.stat_changed=data
    // this.get_commande()
    this.get_commande()
    this.get_approvisionnement()
  }
  les_commandes: any = [];

  get_commande() {
    this.loading_get_commande = true;
    this.api.taf_post("facturation_commande/get", this.filter, (reponse: any) => {
      if (reponse.status) {
        this.les_commandes = this.api1.transformer_commande(reponse.data);
        // if (this.les_commandes) {
        //   this.init_chart(this.les_commandes);
        // }
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("commandes= ", this.les_commandes);
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_commande = false;
    }, (error: any) => {
      this.loading_get_commande = false;
    })
  }
  get_approvisionnement() {
    this.loading_get_approvisionnement = true;
    this.api.taf_post("facturation_approvisionnement/get_dashboard.php", this.filter, (reponse: any) => {
      if (reponse.status) {
        this.les_approvisionnement = reponse.data;
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
        console.log("approvisionnement= ", this.les_approvisionnement);
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_approvisionnement = false;
    }, (error: any) => {
      this.loading_get_approvisionnement = false;
    })
  }
}
