
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-add-type-entrepot',
  templateUrl: './add-type-entrepot.component.html',
  styleUrls: ['./add-type-entrepot.component.scss']
})
export class AddTypeEntrepotComponent {
  @Output()
  cb_add_type_entrepot = new EventEmitter()
  reactiveForm_add_type_entrepot !: FormGroup;
  submitted: boolean = false
  loading_add_type_entrepot: boolean = false
  form_details: any = {}
  loading_get_details_add_type_entrepot_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) { }

  ngOnInit(): void {
    this.get_details_add_type_entrepot_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_type_entrepot = this.formBuilder.group({
      libelle: ["", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_type_entrepot.controls; }
  // validation du formulaire
  onSubmit_add_type_entrepot() {
    this.submitted = true;
    console.log(this.reactiveForm_add_type_entrepot.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_type_entrepot.invalid) {
      return;
    }
    var type_entrepot = this.reactiveForm_add_type_entrepot.value
    type_entrepot.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_type_entrepot(type_entrepot)
  }
  // vider le formulaire
  onReset_add_type_entrepot() {
    this.submitted = false;
    this.reactiveForm_add_type_entrepot.reset();
  }
  add_type_entrepot(type_entrepot: any) {
    this.loading_add_type_entrepot = true;
    this.api.taf_post("facturation_type_entrepot/add", type_entrepot, (reponse: any) => {
      this.loading_add_type_entrepot = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table type_entrepot. Réponse= ", reponse);
        this.onReset_add_type_entrepot()
        this.api.Swal_success("Opération effectuée avec succés");
        this.cb_add_type_entrepot.emit({
          status: true,
          type_entrepot: reponse.data
        })
      } else {
        console.log("L'opération sur la table type_entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_type_entrepot = false;
    })
  }

  get_details_add_type_entrepot_form() {
    this.loading_get_details_add_type_entrepot_form = true;
    this.api.taf_post("facturation_type_entrepot/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table type_entrepot. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table type_entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_type_entrepot_form = false;
    }, (error: any) => {
      this.loading_get_details_add_type_entrepot_form = false;
    })
  }
}
