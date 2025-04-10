
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-add-tickets',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-tickets.component.html',
  styleUrls: ['./add-tickets.component.css']
})
export class AddTicketsComponent {
  reactiveForm_add_tickets !: FormGroup;
  submitted: boolean = false
  loading_add_tickets: boolean = false
  form_details: any = {}
  loading_get_details_add_tickets_form = false
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal,public api1:ApiService) { }

  ngOnInit(): void {
    this.get_details_add_tickets_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_tickets = this.formBuilder.group({
      sujet: ["", Validators.required],
      message: ["", Validators.required],
      id_etat: ["1"],
      id_priorite: ["1", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_tickets.controls; }
  // validation du formulaire
  onSubmit_add_tickets() {
    this.submitted = true;
    console.log(this.reactiveForm_add_tickets.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_tickets.invalid) {
      return;
    }
    var tickets = this.reactiveForm_add_tickets.value
    tickets.user_id = this.api1.infos.token.token_key.token_decoded.taf_data.id_utilisateur
    this.add_tickets(tickets)
  }
  // vider le formulaire
  onReset_add_tickets() {
    this.submitted = false;
    this.reactiveForm_add_tickets.reset();
  }
  add_tickets(tickets: any) {
    this.loading_add_tickets = true;
    this.api.taf_post("tickets/add", tickets, (reponse: any) => {
      this.loading_add_tickets = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table tickets. Réponse= ", reponse);
        this.onReset_add_tickets()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table tickets a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_tickets = false;
    })
  }

  get_details_add_tickets_form() {
    this.loading_get_details_add_tickets_form = true;
    this.api.taf_post("tickets/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table tickets. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table tickets a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_add_tickets_form = false;
    }, (error: any) => {
      this.loading_get_details_add_tickets_form = false;
    })
  }
}
