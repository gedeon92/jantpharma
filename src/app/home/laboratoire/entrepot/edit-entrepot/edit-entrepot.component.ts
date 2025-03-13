
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
    imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-entrepot',
  templateUrl: './edit-entrepot.component.html',
  styleUrls: ['./edit-entrepot.component.scss']
})
export class EditEntrepotComponent {
  reactiveForm_edit_entrepot !: FormGroup;
  submitted: boolean = false
  loading_edit_entrepot: boolean = false
  @Input()
  entrepot_to_edit: any = {}
  @Output()
  cb_edit_entrepot = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_entrepot_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    this.get_details_add_entrepot_form()
    this.update_form(this.entrepot_to_edit)
  }
  // mise à jour du formulaire
  update_form(entrepot_to_edit: any) {
    this.reactiveForm_edit_entrepot = this.formBuilder.group({
      id_type_entrepot: [entrepot_to_edit.id_type_entrepot, Validators.required],
      nom: [entrepot_to_edit.nom, Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_entrepot.controls; }
  // validation du formulaire
  onSubmit_edit_entrepot() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_entrepot.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_entrepot.invalid) {
      return;
    }
    var entrepot = this.reactiveForm_edit_entrepot.value
    this.edit_entrepot({
      condition: JSON.stringify({ id_entrepot: this.entrepot_to_edit.id_entrepot }),
      data: JSON.stringify(entrepot)
    })
  }
  // vider le formulaire
  onReset_edit_entrepot() {
    this.submitted = false;
    this.reactiveForm_edit_entrepot.reset();
  }
  edit_entrepot(entrepot: any) {
    this.loading_edit_entrepot = true;
    this.api.taf_post("facturation_entrepot/edit", entrepot, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_entrepot.emit({
          new_data: JSON.parse(entrepot.data)
        })
        console.log("Opération effectuée avec succés sur la table entrepot. Réponse= ", reponse);
        this.onReset_edit_entrepot()
        this.api.Swal_success("Opération effectuée avec succés");
      } else {
        console.log("L'opération sur la table entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_entrepot = false;
    }, (error: any) => {
      this.loading_edit_entrepot = false;
    })
  }
  get_details_add_entrepot_form() {
    this.loading_get_details_add_entrepot_form = true;
    this.api.taf_post("facturation_entrepot/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table entrepot. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_entrepot_form = false;
    }, (error: any) => {
      this.loading_get_details_add_entrepot_form = false;
    })
  }
}
