
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-add-produit-fini-commercial',
  templateUrl: './add-produit-fini-commercial.component.html',
  styleUrls: ['./add-produit-fini-commercial.component.scss'],
})
export class AddProduitFiniCommercialComponent {
  reactiveForm_add_produit_fini_commercial !: FormGroup;
  submitted: boolean = false
  loading_add_produit_fini_commercial: boolean = false
  form_details: any = {}
  loading_get_details_add_produit_fini_commercial_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_produit_fini_commercial_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_produit_fini_commercial = this.formBuilder.group({
      libelle: ["", Validators.required],
      Unite: [""],
      id_produit_fini: ["", Validators.required],
      status: ["1", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_produit_fini_commercial.controls; }
  // validation du formulaire
  onSubmit_add_produit_fini_commercial() {
    this.submitted = true;
    console.log(this.reactiveForm_add_produit_fini_commercial.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_produit_fini_commercial.invalid) {
      return;
    }
    var produit_fini_commercial = this.reactiveForm_add_produit_fini_commercial.value
    produit_fini_commercial.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_produit_fini_commercial(produit_fini_commercial)
  }
  // vider le formulaire
  onReset_add_produit_fini_commercial() {
    this.submitted = false;
    this.reactiveForm_add_produit_fini_commercial.reset();
  }
  add_produit_fini_commercial(produit_fini_commercial: any) {
    this.loading_add_produit_fini_commercial = true;
    this.api.taf_post("facturation_produit_fini_commercial/add", produit_fini_commercial, (reponse: any) => {
      this.loading_add_produit_fini_commercial = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table produit_fini_commercial. Réponse= ", reponse);
        this.onReset_add_produit_fini_commercial()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
        })
      } else {
        console.log("L'opération sur la table produit_fini_commercial a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_produit_fini_commercial = false;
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
