import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-edit-mode-paiement',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule ,NgSelectModule],
  templateUrl: './edit-mode-paiement.component.html',
  styleUrl: './edit-mode-paiement.component.scss'
})
export class EditModePaiementComponent {
  reactiveForm_edit_caisse_espece !: FormGroup;
  submitted: boolean = false
  loading_edit_caisse_espece: boolean = false
  @Input()
  caisse_espece_to_edit: any = {}
  form_details: any = {}
  loading_get_details_edit_caisse_espece_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_edit_caisse_espece_form()
    this.update_form(this.caisse_espece_to_edit)
  }
  // mise à jour du formulaire
  update_form(caisse_espece_to_edit: any) {
    this.reactiveForm_edit_caisse_espece = this.formBuilder.group({
      id_devise: [caisse_espece_to_edit.id_devise],
      id_type_espece: [caisse_espece_to_edit.id_type_espece, Validators.required],
      nom_espece: [caisse_espece_to_edit.nom_espece],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_caisse_espece.controls; }
  // validation du formulaire
  onSubmit_edit_caisse_espece() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_caisse_espece.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_caisse_espece.invalid) {
      return;
    }
    var caisse_espece = this.reactiveForm_edit_caisse_espece.value
    this.edit_caisse_espece({
      condition: JSON.stringify({ id_espece: this.caisse_espece_to_edit.id_espece }),
      data: JSON.stringify(caisse_espece)
    })
  }
  // vider le formulaire
  onReset_edit_caisse_espece() {
    this.submitted = false;
    this.reactiveForm_edit_caisse_espece.reset();
  }
  edit_caisse_espece(caisse_espece: any) {
    this.loading_edit_caisse_espece = true;
    this.api.taf_post("caisse_espece/edit", caisse_espece, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close({
          status: true,
          new_data: JSON.parse(caisse_espece.data)
        })
        console.log("Opération effectuée avec succés sur la table caisse_espece. Réponse= ", reponse);
        this.onReset_edit_caisse_espece()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table caisse_espece a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_caisse_espece = false;
    }, (error: any) => {
      this.loading_edit_caisse_espece = false;
    })
  }
  get_details_edit_caisse_espece_form() {
    this.loading_get_details_edit_caisse_espece_form = true;
    this.api.taf_post("caisse_espece/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_espece. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_espece a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_caisse_espece_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_caisse_espece_form = false;
    })
  }
}
