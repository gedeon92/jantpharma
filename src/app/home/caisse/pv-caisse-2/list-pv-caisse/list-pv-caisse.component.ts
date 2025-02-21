import { Component, OnInit } from '@angular/core';
import { EditPvCaisseComponent } from '../edit-pv-caisse/edit-pv-caisse.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { AddPvCaisseComponent } from '../add-pv-caisse/add-pv-caisse.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import moment from 'moment';
import { DetailsPvCaisseComponent } from '../details-pv-caisse/details-pv-caisse.component';
import { VerifierCaisseComponent } from '../verifier-caisse/verifier-caisse.component';
import { ValiderCaisseComponent } from '../valider-caisse/valider-caisse.component';

@Component({
  selector: 'app-list-pv-caisse',
  imports: [FormsModule, RouterLink , NgxPaginationModule, CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './list-pv-caisse.component.html',
  styleUrl: './list-pv-caisse.component.scss'
})
export class ListPvCaisseComponent implements OnInit {
  loading_get_caisse_pv_caisse = false
  list: any[] = [];
  selected_caisse_pv_caisse: any = undefined
  filter: any = {
    text: "",
    date_debut: "",
    date_fin: "",
    id_utilisateur: "",
    id_etat_pv_caisse: "",
    id_session: "",
  }
  p: number = 1;
  user: any
  details: any = {
    les_pv_caisses: [],
    les_caissiers: [],
    les_etats_du_pv_de_caisse: [],
  }
  constructor(public api: ApiService, private modalService: NgbModal) {
    this.user = api.token.user_connected
  }
  ngOnInit(): void {
    if (+this.api.current_entreprise.id_privilege == 2) {
      this.get_caisse_pv_caisse_caissier()
    } else {
      this.get_caisse_pv_caisse()
    }
  }
  get_caisse_pv_caisse() {
    this.loading_get_caisse_pv_caisse = true;
    this.api.taf_post("caisse_pv_caisse/get2", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.details = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_caisse_pv_caisse = false;
    }, (error: any) => {
      this.loading_get_caisse_pv_caisse = false;
    })
  }
  get_caisse_pv_caisse_caissier() {
    this.loading_get_caisse_pv_caisse = true;
    this.api.taf_post("caisse_pv_caisse/get_pv_vaissier", { "id_entreprise": this.api.current_entreprise.id_entreprise, "id_caissier": this.api.current_entreprise.id_utilisateur_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.details = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_caisse_pv_caisse = false;
    }, (error: any) => {
      this.loading_get_caisse_pv_caisse = false;
    })
  }
  openModal_add_caisse_pv_caisse() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddPvCaisseComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        if (+this.api.current_entreprise.id_privilege == 4) {
          this.get_caisse_pv_caisse_caissier()
        } else {
          this.get_caisse_pv_caisse()
        }
      } else {

      }
    })
  }
  openModal_edit_caisse_pv_caisse(one_caisse_pv_caisse: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditPvCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.caisse_pv_caisse_to_edit = one_caisse_pv_caisse;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        if (+this.api.current_entreprise.id_privilege == 4) {
          this.get_caisse_pv_caisse_caissier()
        } else {
          this.get_caisse_pv_caisse()
        }
      } else {

      }
    })
  }
  openModal_voir_caisse_pv_caisse(one_caisse_pv_caisse: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsPvCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_pv_caisse = one_caisse_pv_caisse;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_caisse_pv_caisse()
      } else {

      }
    })
  }
  openModal_valider_caisse_pv_caisse(one_caisse_pv_caisse: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(ValiderCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.caisse_pv_caisse_to_edit = one_caisse_pv_caisse;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_pv_caisse()
      } else {

      }
    })
  }

  openModal_verifier_caisse_pv_caisse(one_caisse_pv_caisse: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(VerifierCaisseComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.caisse_pv_caisse_to_edit = one_caisse_pv_caisse;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_pv_caisse()
      } else {

      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.details.les_pv_caisses.filter((one_caisse_pv_caisse: any) => {
      // let text = this.filter.text == "" || JSON.stringify(one_caisse_pv_caisse).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_utilisateur = this.filter.id_utilisateur == "" || +one_caisse_pv_caisse.id_caissier == +this.filter.id_utilisateur// text
      let id_etat_pv_caisse = this.filter.id_etat_pv_caisse == "" || +one_caisse_pv_caisse.id_etat_pv_caisse == +this.filter.id_etat_pv_caisse// text
      let date_debut = this.filter.date_debut == "" || moment(one_caisse_pv_caisse.date_heure).isSameOrAfter(this.filter.date_debut, "D") // text
      let date_fin = this.filter.date_fin == "" || moment(this.filter.date_fin).isSameOrAfter(one_caisse_pv_caisse.date_heure, "D") // text
      let id_session = this.filter.id_session == "" || +one_caisse_pv_caisse.id_session == +this.filter.id_session// text
      return id_utilisateur && id_etat_pv_caisse && date_debut && date_fin && id_session
    })
  }
  update_filter() {
  }

  select_pv_caisse(pv_caisse: any, action: string) {
    console.log('pv caisse selected: ', event);
    // if (this.can_view_pv_caisse(pv_caisse)) {

    // }
    // else if (can_verify_pv_caisse(pv_caisse)) {
    //   if(user_role == 4){
    //     <button (click)="select_pv_caisse(pv_caisse, 'verifier')" mat-stroked-button style="color: #04B2D9;">Valider</button>
    //   }else {

    //     <button (click)="select_pv_caisse(pv_caisse, 'verifier')" mat-stroked-button style="color: #04B2D9;">Vérifier</button>
    //   }
    // }
    // else {
    //   <button (click)="select_pv_caisse(pv_caisse, 'edit')" mat-stroked-button style="color: #04B2D9;">Modifier</button>
    // }
    // switch () {
    //   case 'verifier':
    //     this.open_dialog_and_handle_result(event.pv_caisse, 'verifier');
    //     break;
    //   case 'edit':
    //     this.open_dialog_and_handle_result(event.pv_caisse, 'edit');
    //     break;
    //   case 'add':
    //     this.open_dialog_and_handle_result(event.pv_caisse, 'add');
    //     break;
    //   default:
    //     break;
    // }
  }
}
