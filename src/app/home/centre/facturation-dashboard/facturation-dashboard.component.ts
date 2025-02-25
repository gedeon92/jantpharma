import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import moment from 'moment';
import { Block } from 'notiflix';


@Component({
  selector: 'app-facturation-dashboard',
  templateUrl: './facturation-dashboard.component.html',
  styleUrl: './facturation-dashboard.component.scss'
})
export class FacturationDashboardComponent implements OnInit{
  stat_changed=false;
  filter: any = {
    date_debut: moment().startOf('y').format('YYYY-MM-DD'),
    date_fin: moment().endOf('y').format('YYYY-MM-DD'),
    id_entreprise:this.api.current_entreprise.id_entreprise,
    changed:false
  }
  date:any=this.api.format_current_date().jma3;
  loading_get_commande=false;
  loading_get_approvisionnement=false;
  les_approvisionnement:any=[];
  constructor(public api:ApiService){

  }
  ngOnInit(): void {
    this.get_commande()
    this.get_approvisionnement();
  }

  date_period_reset(){
    this.filter.date_debut= moment().startOf('y').format('YYYY-MM-DD');
    this.filter.date_fin= moment().endOf('y').format('YYYY-MM-DD');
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
  les_commandes:any=[];
  les_type_matiere_premieres:any=[];

  get_commande() {
    // Block.dots(".loaderchart");
    this.loading_get_commande = true;
    this.api.taf_post("centre_commande/get_dashboard", this.filter, (reponse: any) => {
      if (reponse.status) {
        // Block.remove(".loaderchart");
        this.les_commandes = this.api.transformer_commande(reponse.data);
        this.les_type_matiere_premieres = reponse.les_type_matiere_premieres;
        // if (this.les_commandes) {
        //   this.init_chart(this.les_commandes);
        // }
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("commandes= ", this.les_commandes);
      } else {
        // Block.remove(".loaderchart");
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_commande = false;
    }, (error: any) => {
      // Block.remove(".loaderchart");
      this.loading_get_commande = false;
    })
  }
  get_approvisionnement() {
    this.loading_get_approvisionnement = true;
    this.api.taf_post("centre_approvisionnement/get_dashboard.php", this.filter, (reponse: any) => {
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

  date_add(){
    this.date=moment(this.date).add(1,'day').format("YYYY-MM-DD");
    console.warn(this.date)
  }
  date_substract(){
    this.date=moment(this.date).subtract(1,'day').format("YYYY-MM-DD");
    console.warn(this.date)
  }
}
