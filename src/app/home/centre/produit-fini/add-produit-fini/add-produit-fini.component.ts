
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-add-produit-fini',
  templateUrl: './add-produit-fini.component.html',
  styleUrls: ['./add-produit-fini.component.scss']
})
export class AddProduitFiniComponent {
  @Output()
  cb_add_produit_fini = new EventEmitter()
  reactiveForm_add_produit_fini !: FormGroup;
  submitted: boolean = false
  loading_add_produit_fini: boolean = false
  form_details: any = {}
  loading_get_details_add_produit_fini_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) { }

  ngOnInit(): void {
    this.get_details_add_produit_fini_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_produit_fini = this.formBuilder.group({
      libelle: ["", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_produit_fini.controls; }
  // validation du formulaire
  onSubmit_add_produit_fini() {
    this.submitted = true;
    console.log(this.reactiveForm_add_produit_fini.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_produit_fini.invalid) {
      return;
    }
    var produit_fini = this.reactiveForm_add_produit_fini.value
    produit_fini.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_produit_fini(produit_fini)
  }
  // vider le formulaire
  onReset_add_produit_fini() {
    this.submitted = false;
    this.reactiveForm_add_produit_fini.reset();
  }
  add_produit_fini(produit_fini: any) {
    this.loading_add_produit_fini = true;
    this.api.taf_post("facturation_produit_fini/add", produit_fini, (reponse: any) => {
      this.loading_add_produit_fini = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table produit_fini. Réponse= ", reponse);
        this.onReset_add_produit_fini()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.cb_add_produit_fini.emit({
          status: true,
          produit_fini: reponse.data
        })
      } else {
        console.log("L'opération sur la table produit_fini a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_produit_fini = false;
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
