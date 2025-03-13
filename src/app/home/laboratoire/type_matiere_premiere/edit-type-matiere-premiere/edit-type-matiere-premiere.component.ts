import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-type-matiere-premiere',
  templateUrl: './edit-type-matiere-premiere.component.html',
  styleUrl: './edit-type-matiere-premiere.component.scss'
})
export class EditTypeMatierePremiereComponent {
  reactiveForm_edit_type_matiere_premiere !: FormGroup;
  submitted: boolean = false
  loading_edit_type_matiere_premiere: boolean = false
  @Input()
  type_matiere_premiere_to_edit: any = {}
  @Output()
  cb_edit_type_matiere_premiere = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_type_matiere_premiere_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    //this.get_details_add_type_matiere_premiere_form()
    this.update_form(this.type_matiere_premiere_to_edit)
  }
  // mise à jour du formulaire
  update_form(type_matiere_premiere_to_edit: any) {
    this.reactiveForm_edit_type_matiere_premiere = this.formBuilder.group({
      libelle: [type_matiere_premiere_to_edit.libelle, Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_type_matiere_premiere.controls; }
  // validation du formulaire
  onSubmit_edit_type_matiere_premiere() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_type_matiere_premiere.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_type_matiere_premiere.invalid) {
      return;
    }
    var type_matiere_premiere = this.reactiveForm_edit_type_matiere_premiere.value
    this.edit_type_matiere_premiere({
      condition: { id_type_matiere_premiere: this.type_matiere_premiere_to_edit.id_type_matiere_premiere },
      data: type_matiere_premiere
    })
  }
  // vider le formulaire
  onReset_edit_type_matiere_premiere() {
    this.submitted = false;
    this.reactiveForm_edit_type_matiere_premiere.reset();
  }
  edit_type_matiere_premiere(type_matiere_premiere: any) {
    console.warn("edit type", type_matiere_premiere)
    this.loading_edit_type_matiere_premiere = true;
    this.api.taf_post("facturation_type_matiere_premiere/edit", type_matiere_premiere, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_type_matiere_premiere.emit({
          new_data: type_matiere_premiere.data
        })
        console.log("Opération effectuée avec succés sur la table type_matiere_premiere. Réponse= ", reponse);
        this.onReset_edit_type_matiere_premiere()
        this.api.Swal_success("Opération effectuée avec succés");
      } else {
        console.log("L'opération sur la table type_matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_type_matiere_premiere = false;
    }, (error: any) => {
      this.loading_edit_type_matiere_premiere = false;
    })
  }
  get_details_add_type_matiere_premiere_form() {
    this.loading_get_details_add_type_matiere_premiere_form = true;
    this.api.taf_post("facturation_type_matiere_premiere/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table type_matiere_premiere. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table type_matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_type_matiere_premiere_form = false;
    }, (error: any) => {
      this.loading_get_details_add_type_matiere_premiere_form = false;
    })
  }
}
