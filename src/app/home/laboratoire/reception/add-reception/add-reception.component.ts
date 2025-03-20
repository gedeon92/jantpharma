
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-reception',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-reception.component.html',
  styleUrls: ['./add-reception.component.scss']
})
export class AddReceptionComponent {
  reactiveForm_add_reception !: FormGroup;
  submitted:boolean=false
  loading_add_reception :boolean=false
  form_details: any = {}
  loading_get_details_add_reception_form = false
  constructor(private formBuilder: FormBuilder,public api:ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
      this.get_details_add_reception_form()
      this.init_form()
  }
  init_form() {
      this.reactiveForm_add_reception  = this.formBuilder.group({
          id_approvisionnement: [""],
date: ["", Validators.required],
updated_at: ["", Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_reception .controls; }
  // validation du formulaire
  onSubmit_add_reception () {
      this.submitted = true;
      console.log(this.reactiveForm_add_reception .value)
      // stop here if form is invalid
      if (this.reactiveForm_add_reception .invalid) {
          return;
      }
      var reception =this.reactiveForm_add_reception .value
      this.add_reception (reception )
  }
  // vider le formulaire
  onReset_add_reception () {
      this.submitted = false;
      this.reactiveForm_add_reception .reset();
  }
  add_reception(reception: any) {
      this.loading_add_reception = true;
      this.api.taf_post("reception/add", reception, (reponse: any) => {
      this.loading_add_reception = false;
      if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table reception. Réponse= ", reponse);
          this.onReset_add_reception()
          this.api.Swal_success("Opération éffectuée avec succés")
          this.activeModal.close(reponse)
      } else {
          console.log("L'opération sur la table reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
        this.loading_add_reception = false;
    })
  }
  
  get_details_add_reception_form() {
      this.loading_get_details_add_reception_form = true;
      this.api.taf_post("reception/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table reception. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_details_add_reception_form = false;
      }, (error: any) => {
      this.loading_get_details_add_reception_form = false;
    })
  }
}
