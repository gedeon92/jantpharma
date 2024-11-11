import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddApprovisionnementComponent } from '../add-approvisionnement/add-approvisionnement.component';
import { EditApprovisionnementComponent } from '../edit-approvisionnement/edit-approvisionnement.component';
import { DetailsApprovisionnementComponent } from '../details-approvisionnement/details-approvisionnement.component';
@Component({
  selector: 'app-list-approvisionnement',
  templateUrl: './list-approvisionnement.component.html',
  styleUrls: ['./list-approvisionnement.component.css']
})

export class ListApprovisionnementComponent {
  loading_get_approvisionnement = false
  les_approvisionnements: any[] = []
  selected_approvisionnement: any = undefined
  approvisionnement_to_edit: any = undefined
  detail_to_edit: any = undefined
  loading_delete_approvisionnement = false
  pageSize = 50;
  pageIndex = 0;
  pageSizeOptions = [10, 20, 30, 40, 50, 100];
  debut = 0;
  fin = this.pageSize;
  // pageEvent!: PageEvent;
  list: any[] = []
  filter: any = {
    date_debut: this.api.format_current_date().jma3,
    date_fin: this.api.format_current_date().jma3,
    recherche: "",
    id_entrepot: "",
    les_entrepots: [],
    id_etat_approvisionnement:"",
    les_etat_approvisionnements: []
  }
  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_approvisionnement()
  }

  get_approvisionnement() {
    this.loading_get_approvisionnement = true;
    this.api.taf_post("facturation_approvisionnement/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_approvisionnements = reponse.data.reduce((res: any[], actu: any) => {
          // verifier si
          let actu_existe_index = res.findIndex((one: any) => one.id_approvisionnement == actu.id_approvisionnement)// -1 s'il n'existe pas
          if (actu_existe_index !== -1) {
            // Si l'approvisionnement existe déjà dans `res`, ajoutez les détails à `les_details`
            res[actu_existe_index].les_details.push(actu);
          } else {
            // Si c'est un nouvel approvisionnement, créez un nouvel objet avec `les_details` initialisé
            const newEntry = Object.assign({}, actu)
            newEntry.les_details = [actu]
            res.push(newEntry);
          }
          return res
        }, [])
          .map((one: any) => {
            if (one.id_etat_approvisionnement == 1) {
              one.couleur_etatapprovisionnement = "bg-success"
              one.color_text = "text-success"
            } else if (one.id_etat_approvisionnement == 2) {
              one.color_text = "text-danger"
              one.couleur_etatapprovisionnement = "bg-danger"
            } else {
              one.color_text = "text-secondary"
              one.couleur_etatapprovisionnement = "bg-secondary"
            }
            one.les_details = one.les_details.map((actu: any) => {
              actu.quantite_vendue = 0
              actu.quantite_retournee = 0
              actu.quantite_inutilisee = 0
              actu.quantite_transferee = 0
              actu.reste = actu.quantite - +actu.quantite_vendue
              actu.taux_vente = actu.quantite > 0 ? ((actu.quantite_vendue * 100) / actu.quantite) : 0
              actu.taux_retour = actu.quantite > 0 ? ((actu.quantite_retournee * 100) / actu.quantite) : 0
              actu.taux_inutilisation = actu.quantite > 0 ? ((actu.quantite_inutilisee * 100) / actu.quantite) : 0
              actu.taux_transfert = actu.quantite > 0 ? ((actu.quantite_transferee * 100) / actu.quantite) : 0
              return actu
            }, 0)
            one.quantite_totale = one.les_details.reduce((res: number, actu: any) => {
              res += actu.quantite
              return res
            }, 0)
            one.quantite_restante = +one.quantite_totale - (+one.quantite_totale_vendue || 0)
            return one
          })
        this.filter.les_entrepots = this.les_approvisionnements.reduce((res: any, actu: any) => {
          let entrepot_existe_index = res.findIndex((one: any) => one.id_entrepot == actu.id_entrepot)
          if (entrepot_existe_index == -1) {
            res.push({
              id_entrepot: actu.id_entrepot,
              nom_entrepot: actu.nom_entrepot,
            })
          }
          return res
        }, [])
        this.filter.les_etat_approvisionnements = this.les_approvisionnements.reduce((res: any, actu: any) => {
          let entrepot_existe_index = res.findIndex((one: any) => one.id_etat_approvisionnement == actu.id_etat_approvisionnement)
          if (entrepot_existe_index == -1) {
            res.push({
              id_etat_approvisionnement: actu.id_etat_approvisionnement,
              titre: actu.titre,
            })
          }
          return res
        }, [])
        this.filter_change()
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_approvisionnement = false;
    }, (error: any) => {
      this.loading_get_approvisionnement = false;
    })
  }

  after_add(event: any) {
    this.get_approvisionnement()
  }
  after_edit(params: any) {
    this.get_approvisionnement()
  }
  voir_plus(one_approvisionnement: any) {
    this.selected_approvisionnement = one_approvisionnement
  }
  on_click_edit(one_approvisionnement: any) {
    this.approvisionnement_to_edit = one_approvisionnement
    console.log("approvisionnement to edit", this.approvisionnement_to_edit)
  }
  on_click_edit_detail(one_type_oac: any) {
    this.detail_to_edit = one_type_oac
  }

  on_close_modal_edit_detail() {
    this.detail_to_edit = undefined
  }
  on_close_modal_edit_detail2() {
    this.approvisionnement_to_edit = undefined
  }
  on_close_modal_edit() {
    this.approvisionnement_to_edit = undefined
  }

  pagination() {
    this.debut = this.pageSize * this.pageIndex;
    this.fin = this.debut + this.pageSize;
    if (this.fin > this.list.length) {
      this.fin = this.list.length
    }
  }
  filter_change() {
    this.list = this.les_approvisionnements.filter((un_appro: any) => {
      let les_details = un_appro.les_details.filter((un_appro: any) => {
        let debut = !this.filter.date_debut || moment(un_appro.date_arrive).isSameOrAfter(this.filter.date_debut, 'day')
        let fin = !this.filter.date_fin || moment(un_appro.date_arrive).isSameOrBefore(this.filter.date_fin, 'day')
        let recherche = JSON.stringify(un_appro).toLowerCase().replace(/\s/g, '')
          .includes(this.filter.recherche.toLowerCase().replace(/\s/g, ''))
        let id_entrepot = !this.filter.id_entrepot || this.filter.id_entrepot == un_appro.id_entrepot
        return debut && fin && recherche && id_entrepot
      })
      return les_details.length > 0
    }).map((one: any) => {
      let un_appro = Object.assign({}, one)
      un_appro.les_details = un_appro.les_details.filter((un_appro: any) => {
        let debut = !this.filter.date_debut || moment(un_appro.date_arrive).isSameOrAfter(this.filter.date_debut, 'day')
        let fin = !this.filter.date_fin || moment(un_appro.date_arrive).isSameOrBefore(this.filter.date_fin, 'day')
        let recherche = JSON.stringify(un_appro).toLowerCase().replace(/\s/g, '')
          .includes(this.filter.recherche.toLowerCase().replace(/\s/g, ''))
        let id_entrepot = !this.filter.id_entrepot || this.filter.id_entrepot == un_appro.id_entrepot
        return debut && fin && recherche && id_entrepot
      })
      return un_appro
    })
    console.log("list = ", this.list)
    this.pagination()
  }
  openModal_add_approvisionnement() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddApprovisionnementComponent, { ...options, backdrop: 'static', })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_approvisionnement()
      } else {

      }
    })
  }
  openModal_edit_approvisionnement(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditApprovisionnementComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.approvisionnement_to_edit = data
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_approvisionnement()
      } else {

      }
    })
  }
  openModal_datils_approvisionnement(data: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsApprovisionnementComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.selected_approvisionnement = data
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_approvisionnement()
      } else {

      }
    })
  }
}
