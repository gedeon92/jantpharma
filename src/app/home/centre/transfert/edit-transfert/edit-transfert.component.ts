import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-edit-transfert',
  templateUrl: './edit-transfert.component.html',
  styleUrl: './edit-transfert.component.scss'
})
export class EditTransfertComponent {
  reactiveForm_edit_facturation_transfert !: FormGroup;
  submitted: boolean = false
  loading_edit_facturation_transfert: boolean = false
  @Input()
  facturation_transfert_to_edit: any = {}

  loading_get_details_edit_facturation_transfert_form = false
  form_details: any = {}
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    this.get_details_edit_facturation_transfert_form()
    this.update_form(this.facturation_transfert_to_edit)
  }
  // mise à jour du formulaire
  update_form(facturation_transfert_to_edit: any) {
    this.reactiveForm_edit_facturation_transfert = this.formBuilder.group({
      id_matiere_premiere: [facturation_transfert_to_edit.id_matiere_premiere, Validators.required],
      id_entrepot_depart: [facturation_transfert_to_edit.id_entrepot_depart, Validators.required],
      id_entrepot_destination: [facturation_transfert_to_edit.id_entrepot_destination, Validators.required],
      quantite: [facturation_transfert_to_edit.quantite, Validators.required],
      titre: [facturation_transfert_to_edit.titre],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_facturation_transfert.controls; }
  // validation du formulaire
  onSubmit_edit_facturation_transfert() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_facturation_transfert.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_facturation_transfert.invalid) {
      return;
    }
    var facturation_transfert = this.reactiveForm_edit_facturation_transfert.value
    this.edit_facturation_transfert({
      condition: { id_facturation_transfert: this.facturation_transfert_to_edit.id_facturation_transfert },
      data: facturation_transfert
    })
  }
  // vider le formulaire
  onReset_edit_facturation_transfert() {
    this.submitted = false;
    this.reactiveForm_edit_facturation_transfert.reset();
  }
  edit_facturation_transfert(facturation_transfert: any) {
    this.loading_edit_facturation_transfert = true;
    this.api.taf_post("facturation_transfert/edit", facturation_transfert, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table facturation_transfert. Réponse= ", reponse);
        this.onReset_edit_facturation_transfert()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table facturation_transfert a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_edit_facturation_transfert = false;
    }, (error: any) => {
      this.loading_edit_facturation_transfert = false;
    })
  }
  get_details_edit_facturation_transfert_form() {
    this.loading_get_details_edit_facturation_transfert_form = true;
    this.api.taf_post("facturation_transfert/get_form_details",  { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table facturation_transfert. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_transfert a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_facturation_transfert_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_facturation_transfert_form = false;
    })
  }
}
