
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-detail-reception',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-detail-reception.component.html',
  styleUrls: ['./add-detail-reception.component.scss']
})
export class AddDetailReceptionComponent {
  reactiveForm_add_detail_reception !: FormGroup;
  submitted:boolean=false
  loading_add_detail_reception :boolean=false
  form_details: any = {}
  loading_get_details_add_detail_reception_form = false
  constructor(private formBuilder: FormBuilder,public api:ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
      this.get_details_add_detail_reception_form()
      this.init_form()
  }
  init_form() {
      this.reactiveForm_add_detail_reception  = this.formBuilder.group({
          id_matiere_premiere: [""],
id_reception: ["", Validators.required],
quantite: [""],
prix_unitaire: [""],
prix_unitaire_devise: [""],
date_peremption: [""]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_detail_reception .controls; }
  // validation du formulaire
  onSubmit_add_detail_reception () {
      this.submitted = true;
      console.log(this.reactiveForm_add_detail_reception .value)
      // stop here if form is invalid
      if (this.reactiveForm_add_detail_reception .invalid) {
          return;
      }
      var detail_reception =this.reactiveForm_add_detail_reception .value
      this.add_detail_reception (detail_reception )
  }
  // vider le formulaire
  onReset_add_detail_reception () {
      this.submitted = false;
      this.reactiveForm_add_detail_reception .reset();
  }
  add_detail_reception(detail_reception: any) {
      this.loading_add_detail_reception = true;
      this.api.taf_post("detail_reception/add", detail_reception, (reponse: any) => {
      this.loading_add_detail_reception = false;
      if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table detail_reception. Réponse= ", reponse);
          this.onReset_add_detail_reception()
          this.api.Swal_success("Opération éffectuée avec succés")
          this.activeModal.close(reponse)
      } else {
          console.log("L'opération sur la table detail_reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
        this.loading_add_detail_reception = false;
    })
  }
  
  get_details_add_detail_reception_form() {
      this.loading_get_details_add_detail_reception_form = true;
      this.api.taf_post("detail_reception/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table detail_reception. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table detail_reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_details_add_detail_reception_form = false;
      }, (error: any) => {
      this.loading_get_details_add_detail_reception_form = false;
    })
  }
}
