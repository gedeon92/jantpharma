
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-produit-fini-commercial',
  templateUrl: './edit-produit-fini-commercial.component.html',
  styleUrls: ['./edit-produit-fini-commercial.component.scss'],
})
export class EditProduitFiniCommercialComponent {
  reactiveForm_edit_produit_fini_commercial !: FormGroup;
  submitted: boolean = false
  loading_edit_produit_fini_commercial: boolean = false
  @Input()
  produit_fini_commercial_to_edit: any = {}
  form_details: any = {}
  loading_get_details_add_produit_fini_commercial_form = false
  les_unites: any[] = [
    {
      unite: "Kg"
    },
    {
      unite: "Sac"
    },
  ]
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    this.get_details_add_produit_fini_commercial_form()
    this.update_form(this.produit_fini_commercial_to_edit)
  }
  // mise à jour du formulaire
  update_form(produit_fini_commercial_to_edit: any) {
    this.reactiveForm_edit_produit_fini_commercial = this.formBuilder.group({
      libelle: [produit_fini_commercial_to_edit.libelle],
      Poids: [produit_fini_commercial_to_edit.Poids],
      Unite: [produit_fini_commercial_to_edit.Unite],
      Nom_conditionnement: [produit_fini_commercial_to_edit.Nom_conditionnement],
      id_produit_fini: [produit_fini_commercial_to_edit.id_produit_fini],
      status: [produit_fini_commercial_to_edit.status]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_produit_fini_commercial.controls; }
  // validation du formulaire
  onSubmit_edit_produit_fini_commercial() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_produit_fini_commercial.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_produit_fini_commercial.invalid) {
      return;
    }
    var produit_fini_commercial = this.reactiveForm_edit_produit_fini_commercial.value
    this.edit_produit_fini_commercial({
      condition: JSON.stringify({ id_produit_fini_commercial: this.produit_fini_commercial_to_edit.id_produit_fini_commercial }),
      data: JSON.stringify(produit_fini_commercial)
    })
  }
  // vider le formulaire
  onReset_edit_produit_fini_commercial() {
    this.submitted = false;
    this.reactiveForm_edit_produit_fini_commercial.reset();
  }
  edit_produit_fini_commercial(produit_fini_commercial: any) {
    this.loading_edit_produit_fini_commercial = true;
    this.api.taf_post("facturation_produit_fini_commercial/edit", produit_fini_commercial, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close({
          status: true,
        })
        console.log("Opération effectuée avec succés sur la table produit_fini_commercial. Réponse= ", reponse);
        this.onReset_edit_produit_fini_commercial()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table produit_fini_commercial a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_produit_fini_commercial = false;
    }, (error: any) => {
      this.loading_edit_produit_fini_commercial = false;
    })
  }
  get_details_add_produit_fini_commercial_form() {
    this.loading_get_details_add_produit_fini_commercial_form = true;
    this.api.taf_post("facturation_produit_fini_commercial/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table produit_fini_commercial. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table produit_fini_commercial a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_produit_fini_commercial_form = false;
    }, (error: any) => {
      this.loading_get_details_add_produit_fini_commercial_form = false;
    })
  }
}
