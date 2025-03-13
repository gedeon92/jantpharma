
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-fournisseur',
  templateUrl: './add-fournisseur.component.html',
  styleUrls: ['./add-fournisseur.component.scss']
})
export class AddFournisseurComponent {
  @Output()
  cb_add_fournisseur = new EventEmitter()
  reactiveForm_add_fournisseur !: FormGroup;
  submitted: boolean = false
  loading_add_fournisseur: boolean = false
  form_details: any = {}
  loading_get_details_add_fournisseur_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) { }

  ngOnInit(): void {
    //this.get_details_add_fournisseur_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_fournisseur = this.formBuilder.group({
      nom: ["", Validators.required],
      // prenom: ["", Validators.required],
      email: [""],
      telephone: [""],
      adresse: [""],
      pays: [""]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_fournisseur.controls; }
  // validation du formulaire
  onSubmit_add_fournisseur() {
    this.submitted = true;
    console.log(this.reactiveForm_add_fournisseur.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_fournisseur.invalid) {
      return;
    }
    var fournisseur = this.reactiveForm_add_fournisseur.value
    fournisseur.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_fournisseur(fournisseur)
  }
  // vider le formulaire
  onReset_add_fournisseur() {
    this.submitted = false;
    this.reactiveForm_add_fournisseur.reset();
  }
  add_fournisseur(fournisseur: any) {
    this.loading_add_fournisseur = true;
    this.api.taf_post("facturation_fournisseur/add", fournisseur, (reponse: any) => {
      this.loading_add_fournisseur = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table fournisseur. Réponse= ", reponse);
        this.onReset_add_fournisseur()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.cb_add_fournisseur.emit({
          status: true,
          fournisseur: reponse.data
        })
      } else {
        console.log("L'opération sur la table fournisseur a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_fournisseur = false;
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
