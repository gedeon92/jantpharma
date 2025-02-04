
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-produit-fini',
  templateUrl: './edit-produit-fini.component.html',
  styleUrls: ['./edit-produit-fini.component.scss']
})
export class EditProduitFiniComponent {
  reactiveForm_edit_produit_fini !: FormGroup;
  submitted: boolean = false
  loading_edit_produit_fini: boolean = false
  @Input()
  produit_fini_to_edit: any = {}
  @Output()
  cb_edit_produit_fini = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_produit_fini_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) {

  }
  ngOnInit(): void {
    this.get_details_add_produit_fini_form()
    this.update_form(this.produit_fini_to_edit)
  }
  // mise à jour du formulaire
  update_form(produit_fini_to_edit: any) {
    this.reactiveForm_edit_produit_fini = this.formBuilder.group({
      libelle: [produit_fini_to_edit.libelle, Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_produit_fini.controls; }
  // validation du formulaire
  onSubmit_edit_produit_fini() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_produit_fini.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_produit_fini.invalid) {
      return;
    }
    var produit_fini = this.reactiveForm_edit_produit_fini.value
    this.edit_produit_fini({
      condition: JSON.stringify({ id_produit_fini: this.produit_fini_to_edit.id_produit_fini }),
      data: JSON.stringify(produit_fini)
    })
  }
  // vider le formulaire
  onReset_edit_produit_fini() {
    this.submitted = false;
    this.reactiveForm_edit_produit_fini.reset();
  }
  edit_produit_fini(produit_fini: any) {
    this.loading_edit_produit_fini = true;
    this.api.taf_post("facturation_produit_fini/edit", produit_fini, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_produit_fini.emit({
          new_data: JSON.parse(produit_fini.data)
        })
        console.log("Opération effectuée avec succés sur la table produit_fini. Réponse= ", reponse);
        this.onReset_edit_produit_fini()
        this.api.Swal_success("Opération effectuée avec succés sur la table produit_fini")
      } else {
        console.log("L'opération sur la table produit_fini a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_produit_fini = false;
    }, (error: any) => {
      this.loading_edit_produit_fini = false;
    })
  }
  get_details_add_produit_fini_form() {
    this.loading_get_details_add_produit_fini_form = true;
    this.api.taf_post("facturation_produit_fini/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table produit_fini. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table produit_fini a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_produit_fini_form = false;
    }, (error: any) => {
      this.loading_get_details_add_produit_fini_form = false;
    })
  }
}
