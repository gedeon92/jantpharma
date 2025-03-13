
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-fournisseur',
  templateUrl: './edit-fournisseur.component.html',
  styleUrls: ['./edit-fournisseur.component.scss'],
})
export class EditFournisseurComponent {
  reactiveForm_edit_fournisseur !: FormGroup;
  submitted: boolean = false
  loading_edit_fournisseur: boolean = false
  @Input()
  fournisseur_to_edit: any = {}
  @Output()
  cb_edit_fournisseur = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_fournisseur_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    //this.get_details_add_fournisseur_form()
    this.update_form(this.fournisseur_to_edit)
  }
  // mise à jour du formulaire
  update_form(fournisseur_to_edit: any) {
    this.reactiveForm_edit_fournisseur = this.formBuilder.group({
      nom: [fournisseur_to_edit.nom, Validators.required],
      // prenom: [fournisseur_to_edit.prenom, Validators.required],
      email: [fournisseur_to_edit.email],
      telephone: [fournisseur_to_edit.telephone],
      adresse: [fournisseur_to_edit.adresse],
      pays: [fournisseur_to_edit.pays, Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_fournisseur.controls; }
  // validation du formulaire
  onSubmit_edit_fournisseur() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_fournisseur.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_fournisseur.invalid) {
      return;
    }
    var fournisseur = this.reactiveForm_edit_fournisseur.value
    this.edit_fournisseur({
      condition: JSON.stringify({ id_fournisseur: this.fournisseur_to_edit.id_fournisseur }),
      data: JSON.stringify(fournisseur)
    })
  }
  // vider le formulaire
  onReset_edit_fournisseur() {
    this.submitted = false;
    this.reactiveForm_edit_fournisseur.reset();
  }
  edit_fournisseur(fournisseur: any) {
    this.loading_edit_fournisseur = true;
    this.api.taf_post("facturation_fournisseur/edit", fournisseur, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_fournisseur.emit({
          new_data: JSON.parse(fournisseur.data)
        })
        console.log("Opération effectuée avec succés sur la table fournisseur. Réponse= ", reponse);
        this.onReset_edit_fournisseur()
        this.api.Swal_success("Opération effectuée avec succés sur la table fournisseur")
      } else {
        console.log("L'opération sur la table fournisseur a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_fournisseur = false;
    }, (error: any) => {
      this.loading_edit_fournisseur = false;
    })
  }
  get_details_add_fournisseur_form() {
    this.loading_get_details_add_fournisseur_form = true;
    this.api.taf_post("facturation_fournisseur/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table fournisseur. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table fournisseur a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_fournisseur_form = false;
    }, (error: any) => {
      this.loading_get_details_add_fournisseur_form = false;
    })
  }
}
