import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-edit-detail-controle',
  templateUrl: './edit-detail-controle.component.html',
  styleUrl: './edit-detail-controle.component.scss'
})
export class EditDetailControleComponent {
  reactiveForm_edit_centre_detail_controle !: FormGroup;
  submitted: boolean = false
  loading_edit_centre_detail_controle: boolean = false
  @Input()
  centre_detail_controle_to_edit: any = {}

  loading_get_details = false
  form_details: any = {}
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    this.get_details()
    this.update_form(this.centre_detail_controle_to_edit)
  }
  // mise à jour du formulaire
  update_form(centre_detail_controle_to_edit: any) {
    this.reactiveForm_edit_centre_detail_controle = this.formBuilder.group({
      id_matiere_premiere: [centre_detail_controle_to_edit.id_matiere_premiere, Validators.required],
      id_entrepot: [centre_detail_controle_to_edit.id_entrepot, Validators.required],
      quantite_reelle: [centre_detail_controle_to_edit.quantite_reelle, Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_centre_detail_controle.controls; }
  // validation du formulaire
  onSubmit_edit_centre_detail_controle() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_centre_detail_controle.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_centre_detail_controle.invalid) {
      return;
    }
    var centre_detail_controle = this.reactiveForm_edit_centre_detail_controle.value
    this.edit_centre_detail_controle({
      condition: { id_detail_controle: this.centre_detail_controle_to_edit.id_detail_controle },
      data: centre_detail_controle
    })
  }
  // vider le formulaire
  onReset_edit_centre_detail_controle() {
    this.submitted = false;
    this.reactiveForm_edit_centre_detail_controle.reset();
  }
  edit_centre_detail_controle(centre_detail_controle: any) {
    this.loading_edit_centre_detail_controle = true;
    this.api.taf_post("centre_detail_controle/edit", centre_detail_controle, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table centre_detail_controle. Réponse= ", reponse);
        this.onReset_edit_centre_detail_controle()
        alert("Opération effectuée avec succés sur la table centre_detail_controle")
      } else {
        console.log("L'opération sur la table centre_detail_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_edit_centre_detail_controle = false;
    }, (error: any) => {
      this.loading_edit_centre_detail_controle = false;
    })
  }
  get_details() {
    this.loading_get_details = true;
    this.api.taf_post("centre_controle/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table centre_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table centre_controle a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details = false;
    }, (error: any) => {
      this.loading_get_details = false;
    })
  }
}
