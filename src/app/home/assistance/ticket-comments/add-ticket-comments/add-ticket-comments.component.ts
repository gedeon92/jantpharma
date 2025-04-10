
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-ticket-comments',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-ticket-comments.component.html',
  styleUrls: ['./add-ticket-comments.component.css']
})
export class AddTicketCommentsComponent {
  reactiveForm_add_ticket_comments !: FormGroup;
  submitted:boolean=false
  loading_add_ticket_comments :boolean=false
  form_details: any = {}
  loading_get_details_add_ticket_comments_form = false
  constructor(private formBuilder: FormBuilder,public api:AssistanceApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
      this.get_details_add_ticket_comments_form()
      this.init_form()
  }
  init_form() {
      this.reactiveForm_add_ticket_comments  = this.formBuilder.group({
          ticket_id: ["", Validators.required],
user_id: [""],
message: ["", Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_ticket_comments .controls; }
  // validation du formulaire
  onSubmit_add_ticket_comments () {
      this.submitted = true;
      console.log(this.reactiveForm_add_ticket_comments .value)
      // stop here if form is invalid
      if (this.reactiveForm_add_ticket_comments .invalid) {
          return;
      }
      var ticket_comments =this.reactiveForm_add_ticket_comments .value
      this.add_ticket_comments (ticket_comments )
  }
  // vider le formulaire
  onReset_add_ticket_comments () {
      this.submitted = false;
      this.reactiveForm_add_ticket_comments .reset();
  }
  add_ticket_comments(ticket_comments: any) {
      this.loading_add_ticket_comments = true;
      this.api.taf_post("ticket_comments/add", ticket_comments, (reponse: any) => {
      this.loading_add_ticket_comments = false;
      if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table ticket_comments. Réponse= ", reponse);
          this.onReset_add_ticket_comments()
          this.api.Swal_success("Opération éffectuée avec succés")
          this.activeModal.close(reponse)
      } else {
          console.log("L'opération sur la table ticket_comments a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
        this.loading_add_ticket_comments = false;
    })
  }
  
  get_details_add_ticket_comments_form() {
      this.loading_get_details_add_ticket_comments_form = true;
      this.api.taf_post("ticket_comments/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table ticket_comments. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table ticket_comments a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_details_add_ticket_comments_form = false;
      }, (error: any) => {
      this.loading_get_details_add_ticket_comments_form = false;
    })
  }
}
