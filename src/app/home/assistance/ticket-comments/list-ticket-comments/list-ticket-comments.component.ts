import { Component } from '@angular/core';
  import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
  import { AddTicketCommentsComponent } from '../add-ticket-comments/add-ticket-comments.component';
  import { EditTicketCommentsComponent } from '../edit-ticket-comments/edit-ticket-comments.component';
  import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
  @Component({
    selector: 'app-list-ticket-comments',
    standalone: true, // Composant autonome
    imports: [AddTicketCommentsComponent,EditTicketCommentsComponent,CommonModule], // Dépendances importées
    templateUrl: './list-ticket-comments.component.html',
    styleUrls: ['./list-ticket-comments.component.css']
  })
  export class ListTicketCommentsComponent {
    loading_get_ticket_comments = false
    les_ticket_commentss: any[] = []
    selected_ticket_comments: any = undefined
    ticket_comments_to_edit: any = undefined
    loading_delete_ticket_comments = false
    constructor(public api: AssistanceApiService,private modalService: NgbModal) {
  
    }
    ngOnInit(): void {
      this.get_ticket_comments()
    }
    get_ticket_comments() {
      this.loading_get_ticket_comments = true;
      this.api.taf_post("ticket_comments/get", {}, (reponse: any) => {
        if (reponse.status) {
          this.les_ticket_commentss = reponse.data
          console.log("Opération effectuée avec succés sur la table ticket_comments. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table ticket_comments a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_ticket_comments = false;
      }, (error: any) => {
        this.loading_get_ticket_comments = false;
      })
    }
  
    voir_plus(one_ticket_comments: any) {
      this.selected_ticket_comments = one_ticket_comments
    }
    on_click_edit(one_ticket_comments: any) {
      this.ticket_comments_to_edit = one_ticket_comments
    }
    on_close_modal_edit(){
      this.ticket_comments_to_edit=undefined
    }
    delete_ticket_comments (ticket_comments : any){
      this.loading_delete_ticket_comments = true;
      this.api.taf_post("ticket_comments/delete", ticket_comments,(reponse: any)=>{
        //when success
        if(reponse.status){
          console.log("Opération effectuée avec succés sur la table ticket_comments . Réponse = ",reponse)
          this.get_ticket_comments()
          this.api.Swal_success("Opération éffectuée avec succés")
        }else{
          console.log("L'opération sur la table ticket_comments  a échoué. Réponse = ",reponse)
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_delete_ticket_comments = false;
      },
      (error: any)=>{
        //when error
        console.log("Erreur inconnue! ",error)
        this.loading_delete_ticket_comments = false;
      })
    }
    openModal_add_ticket_comments() {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(AddTicketCommentsComponent, { ...options, backdrop: 'static' })
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_ticket_comments()
        } else {

        }
      })
    }
    openModal_edit_ticket_comments(one_ticket_comments: any) {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(EditTicketCommentsComponent, { ...options, backdrop: 'static', })
      modalRef.componentInstance.ticket_comments_to_edit = one_ticket_comments;
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_ticket_comments()
        } else {

        }
      })
    }
  }