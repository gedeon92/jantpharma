
  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
  import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
  import { CommonModule } from '@angular/common';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-edit-ticket-comments',
    standalone: true, // Composant autonome
    imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
    templateUrl: './edit-ticket-comments.component.html',
    styleUrls: ['./edit-ticket-comments.component.css']
  })
  export class EditTicketCommentsComponent {
    reactiveForm_edit_ticket_comments !: FormGroup;
    submitted: boolean = false
    loading_edit_ticket_comments: boolean = false
    @Input()
    ticket_comments_to_edit: any = {}
    form_details: any = {}
    loading_get_details_edit_ticket_comments_form = false
    constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) { 
        
    }
    ngOnInit(): void {
        this.get_details_edit_ticket_comments_form()
        this.update_form(this.ticket_comments_to_edit)
    }
    // mise à jour du formulaire
    update_form(ticket_comments_to_edit:any) {
        this.reactiveForm_edit_ticket_comments = this.formBuilder.group({
            ticket_id : [ticket_comments_to_edit.ticket_id, Validators.required],
user_id : [ticket_comments_to_edit.user_id],
message : [ticket_comments_to_edit.message, Validators.required]
        });
    }
  
    // acces facile au champs de votre formulaire
    get f(): any { return this.reactiveForm_edit_ticket_comments .controls; }
    // validation du formulaire
    onSubmit_edit_ticket_comments() {
        this.submitted = true;
        console.log(this.reactiveForm_edit_ticket_comments.value)
        // stop here if form is invalid
        if (this.reactiveForm_edit_ticket_comments.invalid) {
            return;
        }
        var ticket_comments = this.reactiveForm_edit_ticket_comments.value
        this.edit_ticket_comments({
        condition:JSON.stringify({id_ticket_comments:this.ticket_comments_to_edit.id_ticket_comments}),
        data:JSON.stringify(ticket_comments)
        })
    }
    // vider le formulaire
    onReset_edit_ticket_comments() {
        this.submitted = false;
        this.reactiveForm_edit_ticket_comments.reset();
    }
    edit_ticket_comments(ticket_comments: any) {
        this.loading_edit_ticket_comments = true;
        this.api.taf_post("ticket_comments/edit", ticket_comments, (reponse: any) => {
            if (reponse.status) {
                this.activeModal.close(reponse)
                console.log("Opération effectuée avec succés sur la table ticket_comments. Réponse= ", reponse);
                //this.onReset_edit_ticket_comments()
                this.api.Swal_success("Opération éffectuée avec succés")
            } else {
                console.log("L'opération sur la table ticket_comments a échoué. Réponse= ", reponse);
                this.api.Swal_error("L'opération a echoué")
            }
            this.loading_edit_ticket_comments = false;
        }, (error: any) => {
            this.loading_edit_ticket_comments = false;
        })
    }
    get_details_edit_ticket_comments_form() {
        this.loading_get_details_edit_ticket_comments_form = true;
        this.api.taf_post("ticket_comments/get_form_details", {}, (reponse: any) => {
          if (reponse.status) {
            this.form_details = reponse.data
            console.log("Opération effectuée avec succés sur la table ticket_comments. Réponse= ", reponse);
          } else {
            console.log("L'opération sur la table ticket_comments a échoué. Réponse= ", reponse);
            this.api.Swal_error("L'opération a echoué")
          }
          this.loading_get_details_edit_ticket_comments_form = false;
        }, (error: any) => {
        this.loading_get_details_edit_ticket_comments_form = false;
      })
    }
  }
  