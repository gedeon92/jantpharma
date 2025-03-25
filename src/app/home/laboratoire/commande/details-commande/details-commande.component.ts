import { Component, Input, OnChanges, OnInit, SimpleChanges, ViewChild, viewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EditAccompteComponent } from '../../accompte/edit-accompte/edit-accompte.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { AddLivraisonComponent } from '../../livraison/add-livraison/add-livraison.component';
import { ListLivraisonComponent } from "../../livraison/list-livraison/list-livraison.component";
import { BonDeLivraisonComponent } from '../bon-de-livraison/bon-de-livraison.component';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, ListLivraisonComponent,BonDeLivraisonComponent],
  selector: 'app-details-commande',
  templateUrl: './details-commande.component.html',
  styleUrl: './details-commande.component.scss'
})
export class DetailsCommandeComponent implements OnInit {
  @Input()
  selected_commande: any = undefined
  commande_to_edit: any = undefined
  commande_to_view: any = undefined
  loading_get_commande = false

  stats: any = {
    total: 0
  }
  constructor(public api: LaboratoireService,public api1:ApiService, public activeModal: NgbActiveModal, private modalService: NgbModal) {

  }

  ngOnInit(): void {
    console.log("selected_commande", this.selected_commande)
    this.stats.total = this.selected_commande.les_details.reduce((res: number, actu: any) => {
      res += actu.prix_ui * actu.quantite
      return res
    }, 0)
  }

  on_click_edit(one_details: any) {
    this.commande_to_view = undefined
    if (this.commande_to_edit) {
      this.commande_to_edit = undefined
    } else {
      this.commande_to_edit = one_details
    }
  }
  on_click_view(selected_commande: any) {
    this.commande_to_edit = undefined
    this.commande_to_view = selected_commande
  }
  on_close_view() {
    this.commande_to_view = undefined
  }
  get_one_commande(id_commande: number) {
    this.loading_get_commande = true;
    this.api.taf_post("commande/get2", { id_commande: id_commande }, (reponse: any) => {
      if (reponse.status) {
        // this.api.les_commandes
        let new_data = this.api1.transformer_commande(reponse.data)
        // console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("new_data= ", new_data)
        // mettre à jour les données actuelles
        this.selected_commande = new_data[0]
        let commande_index = this.api.les_commandes.findIndex((one: any) => one.id_commande == new_data[0]?.id_commande)
        this.api.les_commandes[commande_index] = new_data[0]
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_commande = false;
    }, (error: any) => {
      this.loading_get_commande = false;
    })
  }

  close_after_edit(event: any) {
    console.log("commande_to_edit = ", this.commande_to_edit)
    let new_data = this.api1.transformer_commande(event.data)[0]
    // console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
    console.log("new_data on detailCommande= ", new_data);
    // mettre à jour les données actuelles
    this.selected_commande = new_data
    let commande_index = this.api.les_commandes.findIndex((one: any) => one.id_commande == new_data.id_commande)
    this.api.les_commandes[commande_index] = new_data
    this.commande_to_edit = undefined
  }
  openModal_edit_commande(selected_commande: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditAccompteComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.accompte_to_edit = selected_commande;
    modalRef.componentInstance.id_client = this.selected_commande.id_client
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      // this.section_change(this.filter.section || 1)
      if (result?.status) {
        this.get_one_commande(this.selected_commande.id_commande)
      } else {

      }
    })
  }
  openModal_add_livraison(selected_commande: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddLivraisonComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.accompte_to_edit = selected_commande;
    modalRef.componentInstance.id_client = this.selected_commande.id_client
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      // this.section_change(this.filter.section || 1)
      if (result?.status) {
        this.get_one_commande(this.selected_commande.id_commande)
      } else {

      }
    })
  }



}
