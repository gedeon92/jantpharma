
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-edit-prix',
  templateUrl: './edit-prix.component.html',
  styleUrls: ['./edit-prix.component.scss']
})
export class EditPrixComponent {
  reactiveForm_edit_prix !: FormGroup;
  submitted: boolean = false
  loading_edit_prix: boolean = false
  @Input()
  prix_to_edit: any = {}
  form_details: any = {}
  loading_get_details_add_prix_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_add_prix_form()
    this.update_form(this.prix_to_edit)
  }
  // mise à jour du formulaire
  update_form(prix_to_edit: any) {
    this.reactiveForm_edit_prix = this.formBuilder.group({
      id_produit_fini: [prix_to_edit.id_produit_fini],
      prix: [prix_to_edit.prix]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_prix.controls; }
  // validation du formulaire
  onSubmit_edit_prix() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_prix.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_prix.invalid) {
      return;
    }
    var prix = this.reactiveForm_edit_prix.value
    this.edit_prix({
      condition: JSON.stringify({ id_prix: this.prix_to_edit.id_prix }),
      data: JSON.stringify(prix)
    })
  }
  // vider le formulaire
  onReset_edit_prix() {
    this.submitted = false;
    this.reactiveForm_edit_prix.reset();
  }
  edit_prix(prix: any) {
    this.loading_edit_prix = true;
    this.api.taf_post("facturation_prix/edit", prix, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table prix. Réponse= ", reponse);
        this.onReset_edit_prix()
        alert("Opération effectuée avec succés sur la table prix")
      } else {
        console.log("L'opération sur la table prix a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_prix = false;
    }, (error: any) => {
      this.loading_edit_prix = false;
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
