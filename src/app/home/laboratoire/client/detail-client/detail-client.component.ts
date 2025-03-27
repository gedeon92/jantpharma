import { Component, Input, OnInit } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPrintService, PrintOptions } from 'ngx-print';
import moment from 'moment';
import { DetailsCommandeComponent } from '../../commande/details-commande/details-commande.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { FactureComponent } from '../../commande/facture/facture.component';
import { EditCommandeComponent } from '../../commande/edit-commande/edit-commande.component';
// import { ListTransactionCompteComponent } from '../../transaction-compte/list-transaction-compte/list-transaction-compte.component';

@Component({
  standalone: true,
    imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,NgxPaginationModule,FactureComponent],
  selector: 'app-detail-client',
  templateUrl: './detail-client.component.html',
  styleUrl: './detail-client.component.scss'
})
export class DetailClientComponent implements OnInit {
  loading_get_client = false
  client: any
  id_client: any
  list: any[] = []
  les_commandes: any[] = []
  selected_commande: any
  sans_cadre = false
  sans_prix = false
  p: number = 1;
  selected_client: any
  stats: any = {
    chiffre_affaire: 0,
    nombre_produit: 0,
    nombre_vente: 0,
    dette_client: 0,
    chiffre_affaire_encaisse: 0,
    benefice: 0
  }
  filter: any = {
    text: "",
    client: "",
    date_debut: this.api1.format_current_date().jma3,
    date_fin: this.api1.format_current_date().jma3,
    id_etat_commande: "2",
    section: 1,
    id_etat: ""
  }
  loading_add_facturation_client_compte: boolean = false
  constructor(public api: LaboratoireService,public api1:ApiService, private printService: NgxPrintService, private modalService: NgbModal, public a_route: ActivatedRoute, private route: Router, private location: Location) {
    a_route.params.subscribe((params: any) => {
      console.log("params= ", params)
      this.id_client = params["id_client"]
    })
  }
  ngOnInit(): void {
    this.filter.date_debut = moment().subtract(1, "M").format("YYYY-MM-DD")
    this.filter.date_fin = moment().format("YYYY-MM-DD")
    this.get_client()
  }
  get_client() {
    this.filter.id_entreprise = this.api.current_entreprise.id_entreprise
    this.filter.id_client = this.id_client
    this.loading_get_client = true;
    this.api.taf_post("client/get_profil", this.filter, (reponse: any) => {
      if (reponse.status) {
        this.les_commandes = this.api1.transformer_commande(reponse.data)
        console.warn('fff',this.les_commandes)
        this.selected_client = reponse.info_client[0]
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table client. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table client a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_client = false;
    }, (error: any) => {
      this.loading_get_client = false;
    })
  }

  // print
  async print_facture(sans_cadre: boolean, one_commande: any, sans_prix: boolean) {
    this.sans_cadre = sans_cadre || false
    this.sans_prix = sans_prix || false
    this.selected_commande = one_commande
    console.log("selected_commande= ", this.selected_commande)
    setTimeout(() => {
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'print-facture',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Facture_" + one_commande.id_commande.toString().padStart(4, '0')
      });
      this.printService.print(customPrintOptions);
    }, 300);
  }
  filter_change() {
    this.p = 1
    this.list = this.les_commandes.filter((one_commande: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_commande).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_etat = this.filter.id_etat == "" || (this.filter.id_etat == '1' && + one_commande.reste_a_payer > 0) || (this.filter.id_etat == '2' && + one_commande.reste_a_payer <= 0)
      let date_debut = !this.filter.date_debut || moment(one_commande.date_heure).isSameOrAfter(this.filter.date_debut, 'day');
      let date_fin = !this.filter.date_fin || moment(one_commande.date_heure).isSameOrBefore(this.filter.date_fin, 'day');
      return text && date_debut && date_fin && id_etat
    })
    this.stats = this.list.reduce((res: any, actu: any) => {
      if (actu.id_etat_commande != 3) {
        res.chiffre_affaire += actu.montant_a_payer
        res.dette_client += +actu.reste_a_payer
        // res.chiffre_affaire_encaisse += actu.accompte
        res.chiffre_affaire_encaisse += actu.les_details.reduce((sum: number, one_detail: any) => {
          return one_detail.les_details[one_detail.les_details.length - 1].cumul_acompte
        }, 0)
        res.benefice += actu.les_details.reduce((prev: number, actu: any) => {
          return prev + (actu.prix_achat ? (+actu.prix_ui - actu.prix_achat) * actu.quantite : 0)
        }, 0)
      }
      return res
    }, {
      chiffre_affaire: 0,
      nombre_produit: 0,
      nombre_vente: 0,
      dette_client: 0,
      chiffre_affaire_encaisse: 0,
      benefice: 0
    })

  }
  date_change() {
    this.get_client()
  }

  openModal_detail_commande(selected_commande: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsCommandeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.selected_commande = selected_commande;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      // this.section_change(this.filter.section || 1)
      if (result?.status) {
        // this.get_commande()
      } else {

      }
    })
  }
  goBack() {
    this.location.back();
  }
  add_facturation_client_compte() {
    let facturation_client_compte = {
      id_client: this.id_client
    }
    this.loading_add_facturation_client_compte = true;
    this.api.taf_post("client_compte/add", facturation_client_compte, (reponse: any) => {
      this.loading_add_facturation_client_compte = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table facturation_client_compte. Réponse= ", reponse);
        this.get_client()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table facturation_client_compte a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_facturation_client_compte = false;
    })
  }
  // openModal_list_transaction_client(one_facturation_client: any) {
  //   let options: any = {
  //     centered: true,
  //     scrollable: true,
  //     size: "xl"//'sm' | 'lg' | 'xl' | string
  //   }
  //   let data:any={};
  //   data.montant_total_commande=this.les_commandes.reduce((res:any,actu:any)=>{
  //     return res+ actu.montant_total;
  //   },0);
  //   data.id_compte= one_facturation_client.id_compte
  //   console.warn('hello pass',data)
  //   const modalRef = this.modalService.open(ListTransactionCompteComponent, { ...options, backdrop: 'static', })
  //   modalRef.componentInstance.data =data
  //   modalRef.result.then((result: any) => {
  //     console.log('Modal closed with:', result);
  //     if (result?.status) {
  //     } else {

  //     }
  //   })
  // }

    openModal_edit_commande(commande_to_edit: any) {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "xl"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(EditCommandeComponent, { ...options, backdrop: 'static', })
      modalRef.componentInstance.commande_to_edit = commande_to_edit
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          let new_data = this.api1.transformer_commande(result.data)[0]
          // console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
          console.log("new_data on listCommande= ", new_data);
          this.get_client();
          // mettre à jour les données actuelles
          // let index = this.api.les_commandes.findIndex((one: any) => one.id_commande == new_data.id_commande)
          // this.api.les_commandes[index] = new_data
          // this.get_commande();
          // this.section_change(this.filter.section || 1)
        } else {
          // this.section_change(this.filter.section || 1)
        }
      })
    }
}
