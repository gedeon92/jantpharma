import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-controle',
  templateUrl: './edit-controle.component.html',
  styleUrl: './edit-controle.component.scss'
})
export class EditControleComponent {
  reactiveForm_edit_facturation_controle !: FormGroup;
  submitted: boolean = false
  loading_edit_facturation_controle: boolean = false
  @Input()
  facturation_controle_to_edit: any = {}

  loading_get_details_edit_facturation_controle_form = false
  form_details: any
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    // this.get_details_edit_facturation_controle_form()
    this.update_form(this.facturation_controle_to_edit)
  }
  // mise à jour du formulaire
  update_form(facturation_controle_to_edit: any) {
    this.reactiveForm_edit_facturation_controle = this.formBuilder.group({
      date: [moment(facturation_controle_to_edit.date).format("YYYY-MM-DD"), Validators.required],
      titre: [facturation_controle_to_edit.titre],
      commentaire: [facturation_controle_to_edit.commentaire],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_facturation_controle.controls; }
  // validation du formulaire
  onSubmit_edit_facturation_controle() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_facturation_controle.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_facturation_controle.invalid) {
      return;
    }
    var facturation_controle = this.reactiveForm_edit_facturation_controle.value
    this.edit_facturation_controle({
      condition: { id_controle: this.facturation_controle_to_edit.id_controle },
      data: facturation_controle
    })
  }
  // vider le formulaire
  onReset_edit_facturation_controle() {
    this.submitted = false;
    this.reactiveForm_edit_facturation_controle.reset();
  }
  edit_facturation_controle(facturation_controle: any) {
    this.loading_edit_facturation_controle = true;
    this.api.taf_post("facturation_controle/edit", facturation_controle, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
        this.onReset_edit_facturation_controle()
        alert("Opération effectuée avec succés sur la table facturation_controle")
        this.api.Swal_success("Opération effectuée avec succés sur la table facturation_controle");
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_edit_facturation_controle = false;
    }, (error: any) => {
      this.loading_edit_facturation_controle = false;
    })
  }
  get_details_edit_facturation_controle_form() {
    this.loading_get_details_edit_facturation_controle_form = true;
    this.api.taf_post("facturation_controle/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_facturation_controle_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_facturation_controle_form = false;
    })
  }
}
