
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
declare function toggle_password(): any;

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-client',
  templateUrl: './add-client.component.html',
  styleUrls: ['./add-client.component.scss']
})
export class AddClientComponent {
  @Output()
  cb_add_client = new EventEmitter()

  reactiveForm_add_client !: FormGroup;
  submitted: boolean = false
  loading_add_client: boolean = false
  form_details: any = {}
  loading_get_details_add_client_form = false
  showHidePassword: any;
  tabs_choice = 3;

  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) { }

  ngOnInit(): void {
    this.get_details_add_client_form()
    this.init_form()
    this.updateValidators();
  }
  init_form() {
    this.reactiveForm_add_client = this.formBuilder.group({
      prenom: [""],
      nom_entreprise: ["", Validators.required],
      email: [""],
      adresse: [""],
      nom: [""],
      date_naissance: [""],
      id_carte_assurance: [""],
      telephone: [""],
      id_assurance: [""],
      taux_couverture: [""],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_client.controls; }
  // validation du formulaire
  onSubmit_add_client() {
    this.submitted = true;
    console.log(this.reactiveForm_add_client.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_client.invalid) {
      return;
    }
    var client = this.reactiveForm_add_client.value
    client.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_client(client)
  }
  // vider le formulaire
  onReset_add_client() {
    this.submitted = false;
    this.init_form()
  }
  add_client(client: any) {
    this.loading_add_client = true;
    this.api.taf_post("facturation_client/add", client, (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table client. Réponse= ", reponse);
        this.onReset_add_client()
        this.api.Swal_success("Client ajouté avec succés")
        this.cb_add_client.emit({
          status: true,
          client: reponse.data
        })
      } else {
        console.log("L\'opération sur la table client a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_add_client = false;
    }, (error: any) => {
      this.loading_add_client = false;
    })
  }
  get_details_add_client_form() {
    this.loading_get_details_add_client_form = true;
    this.api.taf_post("facturation_client/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table client. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table client a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_client_form = false;
    }, (error: any) => {
      this.loading_get_details_add_client_form = false;
    })
  }
  toggle_password_button() {
    toggle_password()
  }

  listVilleByzone: any[] = [];

  onSelectZone(zoneId: number) {
    this.listVilleByzone = this.form_details.les_facturation_villes.filter((ville: any) => ville.id_zone === zoneId);
  }

  //
  updateValidators() {
    const taux_couverture = this.reactiveForm_add_client.get('taux_couverture');
    const id_carte_assurance = this.reactiveForm_add_client.get('id_carte_assurance');
    const id_assurance = this.reactiveForm_add_client.get('id_assurance');
    const nom = this.reactiveForm_add_client.get('nom');
    const prenom = this.reactiveForm_add_client.get('prenom');
    const nom_entreprise = this.reactiveForm_add_client.get('nom_entreprise');
    if (this.tabs_choice === 2) {
      taux_couverture?.setValidators([Validators.required]);
      id_carte_assurance?.setValidators([Validators.required]);
      id_assurance?.setValidators([Validators.required]);
      nom_entreprise?.clearValidators();
      nom?.setValidators([Validators.required]);
      prenom?.setValidators([Validators.required]);
    } else if (this.tabs_choice === 1) {
      nom?.setValidators([Validators.required]);
      prenom?.setValidators([Validators.required]);
      nom_entreprise?.clearValidators();
    } else {
      taux_couverture?.clearValidators();
      id_carte_assurance?.clearValidators();
      id_assurance?.clearValidators();
      nom?.clearValidators();
      prenom?.clearValidators();
      nom_entreprise?.setValidators([Validators.required]);
    }
    // Nécessaire pour appliquer les changements
    taux_couverture?.updateValueAndValidity();
    id_carte_assurance?.updateValueAndValidity();
    id_assurance?.updateValueAndValidity();
    nom?.updateValueAndValidity();
    prenom?.updateValueAndValidity();
    nom_entreprise?.updateValueAndValidity();
  }
}
