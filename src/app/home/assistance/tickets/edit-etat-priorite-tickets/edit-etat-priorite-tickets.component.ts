import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-etat-priorite-tickets',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './edit-etat-priorite-tickets.component.html',
  styleUrls: ['./edit-etat-priorite-tickets.component.css']
})
export class EditEtatPrioriteTicketsComponent {
  reactiveForm_edit_tickets !: FormGroup;
  submitted: boolean = false
  loading_edit_tickets: boolean = false
  @Input()
  tickets_to_edit: any = {}
  form_details: any = {}
  loading_get_details_edit_tickets_form = false
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_edit_tickets_form()
    this.update_form(this.tickets_to_edit)
  }
  // mise à jour du formulaire
  update_form(tickets_to_edit: any) {
    this.reactiveForm_edit_tickets = this.formBuilder.group({
      id_etat: [tickets_to_edit.id_etat || "1"],
      id_priorite: [tickets_to_edit.id_priorite || "1"],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_tickets.controls; }
  // validation du formulaire
  onSubmit_edit_tickets() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_tickets.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_tickets.invalid) {
      return;
    }
    var tickets = this.reactiveForm_edit_tickets.value
    this.edit_tickets({
      condition: JSON.stringify({ id_tickets: this.tickets_to_edit.id_tickets }),
      data: JSON.stringify(tickets)
    })
  }
  // vider le formulaire
  onReset_edit_tickets() {
    this.submitted = false;
    this.reactiveForm_edit_tickets.reset();
  }
  edit_tickets(tickets: any) {
    this.loading_edit_tickets = true;
    this.api.taf_post("tickets/edit", tickets, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table tickets. Réponse= ", reponse);
        //this.onReset_edit_tickets()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table tickets a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_tickets = false;
    }, (error: any) => {
      this.loading_edit_tickets = false;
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
