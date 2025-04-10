import { Component } from '@angular/core';
// import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { AddTicketsComponent } from '../add-tickets/add-tickets.component';
import { EditTicketsComponent } from '../edit-tickets/edit-tickets.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { DetailTicketsComponent } from '../detail-tickets/detail-tickets.component';
import { FormsModule } from '@angular/forms';
// import { ApiService } from '../../../../service/api/api.service';
import { EditEtatPrioriteTicketsComponent } from '../edit-etat-priorite-tickets/edit-etat-priorite-tickets.component';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-tickets',
  standalone: true, // Composant autonome
  imports: [AddTicketsComponent, EditTicketsComponent, CommonModule, FormsModule], // Dépendances importées
  templateUrl: './list-tickets.component.html',
  styleUrls: ['./list-tickets.component.css']
})
export class ListTicketsComponent {
  loading_get_tickets = false
  les_ticketss: any[] = []
  list: any[] = []
  selected_tickets: any = undefined
  tickets_to_edit: any = undefined
  loading_delete_tickets = false
  filter: any = {
    text: "",
  }
  form_details: any = {
    id_priorite: "",
    id_etat: "",
  }
  loading_get_details_edit_tickets_form = false
  constructor(public api: AssistanceApiService, private modalService: NgbModal,public api1:ApiService) {

  }
  ngOnInit(): void {
    this.get_details_edit_tickets_form()
    this.get_tickets()
  }
  get_tickets() {
    this.loading_get_tickets = true;
    this.api.taf_post("tickets/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_ticketss = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table tickets. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table tickets a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_tickets = false;
    }, (error: any) => {
      this.loading_get_tickets = false;
    })
  }

  voir_plus(one_tickets: any) {
    this.selected_tickets = one_tickets
  }
  on_click_edit(one_tickets: any) {
    this.tickets_to_edit = one_tickets
  }
  on_close_modal_edit() {
    this.tickets_to_edit = undefined
  }
  delete_tickets(tickets: any) {
    this.loading_delete_tickets = true;
    this.api.taf_post("tickets/delete", tickets, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table tickets . Réponse = ", reponse)
        this.get_tickets()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table tickets  a échoué. Réponse = ", reponse)
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_delete_tickets = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_tickets = false;
      })
  }
  openModal_add_tickets() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddTicketsComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_tickets()
      } else {

      }
    })
  }
  openModal_edit_tickets(one_tickets: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditTicketsComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.tickets_to_edit = one_tickets;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_tickets()
      } else {

      }
    })
  }
  openModal_edit_etat_priorite_tickets(one_tickets: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditEtatPrioriteTicketsComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.tickets_to_edit = one_tickets;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_tickets()
      } else {

      }
    })
  }
  openModal_detail_tickets(one_tickets: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailTicketsComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_tickets = one_tickets;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_tickets()
      } else {

      }
    })
  }
  filter_change() {
    console.log(this.filter);
    
    this.list = this.les_ticketss.filter((one: any) => {
      const text = JSON.stringify(one).toLowerCase().replace(/\s/g, '')
        .includes(this.filter.text.toLowerCase().replace(/\s/g, ''))
      let id_priorite = !this.filter.id_priorite || this.filter.id_priorite == one.id_priorite
      let id_etat = !this.filter.id_etat || this.filter.id_etat == one.id_etat
      return text && id_priorite && id_etat
    })
  }
  get_details_edit_tickets_form() {
    this.loading_get_details_edit_tickets_form = true;
    this.api.taf_post("tickets/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table tickets. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table tickets a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_edit_tickets_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_tickets_form = false;
    })
  }
}