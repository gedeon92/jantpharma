
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-prix',
  templateUrl: './add-prix.component.html',
  styleUrls: ['./add-prix.component.scss']
})
export class AddPrixComponent {
  reactiveForm_add_prix !: FormGroup;
  submitted: boolean = false
  loading_add_prix: boolean = false
  form_details: any = {}
  loading_get_details_add_prix_form = false
  @Input()
  matiere_premiere: any
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_prix_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_prix = this.formBuilder.group({
      id_matiere_premiere: [this.matiere_premiere.id_matiere_premiere, [Validators.required]],
      // prix: [this.matiere_premiere.prix_c || this.matiere_premiere.prix_defaut_c, [Validators.required, Validators.pattern(/^\d+$/)]]
      prix: [this.matiere_premiere.prix || this.matiere_premiere.prix_defaut, [Validators.required, Validators.pattern(/^\d+$/)]]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_prix.controls; }
  // validation du formulaire
  onSubmit_add_prix() {
    this.submitted = true;
    console.log(this.reactiveForm_add_prix.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_prix.invalid) {
      return;
    }
    var prix = this.reactiveForm_add_prix.value
    prix.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_prix(prix)
  }
  // vider le formulaire
  onReset_add_prix() {
    this.submitted = false;
    this.reactiveForm_add_prix.reset();
  }
  add_prix(prix: any) {
    this.loading_add_prix = true;
    this.api.taf_post("facturation_prix/add", prix, (reponse: any) => {
      this.loading_add_prix = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table prix. Réponse= ", reponse);
        this.onReset_add_prix()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table prix a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_prix = false;
    })
  }

  get_details_add_prix_form() {
    this.loading_get_details_add_prix_form = true;
    this.api.taf_post("facturation_prix/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table prix. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table prix a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_prix_form = false;
    }, (error: any) => {
      this.loading_get_details_add_prix_form = false;
    })
  }
}
