
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
declare function toggle_password(): any;

@Component({
  standalone: true,
    imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-client',
  templateUrl: './edit-client.component.html',
  styleUrls: ['./edit-client.component.scss']
})
export class EditClientComponent {
  reactiveForm_edit_client !: FormGroup;
  submitted: boolean = false
  loading_edit_client: boolean = false
  @Input()
  client_to_edit: any = {}
  @Output()
  cb_edit_client = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_client_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    this.get_details_add_client_form()
    this.update_form(this.client_to_edit)
    this.updateValidators();
  }
  // mise à jour du formulaire
  update_form(client_to_edit: any) {
    this.reactiveForm_edit_client = this.formBuilder.group({
      nom: [client_to_edit.nom],
      prenom: [client_to_edit.prenom],
      date_naissance: [client_to_edit.date_naissance],
      id_carte_assurance: [client_to_edit.id_carte_assurance],
      taux_couverture: [client_to_edit.taux_couverture],
      telephone: [client_to_edit.telephone],
      id_assurance: [client_to_edit.id_assurance],
      nom_entreprise: [client_to_edit.nom_entreprise],
      adresse: [client_to_edit.adresse],
      email: [client_to_edit.email],
      // telephone: [client_to_edit.telephone],
      // adresse: [client_to_edit.adresse]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_client.controls; }
  // validation du formulaire
  onSubmit_edit_client() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_client.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_client.invalid) {
      return;
    }
    var client = this.reactiveForm_edit_client.value
    this.edit_client({
      condition: JSON.stringify({ id_client: this.client_to_edit.id_client }),
      data: JSON.stringify(client)
    })
  }
  // vider le formulaire
  onReset_edit_client() {
    this.submitted = false;
    this.reactiveForm_edit_client.reset();
  }
  edit_client(client: any) {
    this.loading_edit_client = true;
    this.api.taf_post("facturation_client/edit", client, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_client.emit({
          new_data: JSON.parse(client.data)
        })
        console.log("Opération effectuée avec succés sur la table client. Réponse= ", reponse);
        this.onReset_edit_client()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table client a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_client = false;
    }, (error: any) => {
      this.loading_edit_client = false;
    })
  }
  get_details_add_client_form() {
    this.loading_get_details_add_client_form = true;
    this.api.taf_post("facturation_client/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data

        this.onSelectZone(this.client_to_edit.id_zone)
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

  updateValidators() {
    const taux_couverture = this.reactiveForm_edit_client.get('taux_couverture');
    const id_carte_assurance = this.reactiveForm_edit_client.get('id_carte_assurance');
    const id_assurance = this.reactiveForm_edit_client.get('id_assurance');
    if (this.client_to_edit.id_carte_assurance) {
      taux_couverture?.setValidators([Validators.required]);
      id_carte_assurance?.setValidators([Validators.required]);
      id_assurance?.setValidators([Validators.required]);
    } else {
      taux_couverture?.clearValidators();
      id_carte_assurance?.clearValidators();
      id_assurance?.clearValidators();
    }
    taux_couverture?.updateValueAndValidity(); // Nécessaire pour appliquer les changements
    id_carte_assurance?.updateValueAndValidity(); // Nécessaire pour appliquer les changements
    id_assurance?.updateValueAndValidity(); // Nécessaire pour appliquer les changements
  }
}
