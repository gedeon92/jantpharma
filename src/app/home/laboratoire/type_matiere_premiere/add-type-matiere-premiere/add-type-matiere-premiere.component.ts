import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-type-matiere-premiere',
  templateUrl: './add-type-matiere-premiere.component.html',
  styleUrl: './add-type-matiere-premiere.component.scss'
})
export class AddTypeMatierePremiereComponent {
  @Output()
  cb_add_type_matiere_premiere = new EventEmitter()
  reactiveForm_add_type_matiere_premiere !: FormGroup;
  submitted: boolean = false
  loading_add_type_matiere_premiere: boolean = false
  form_details: any = {}
  loading_get_details_add_type_matiere_premiere_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) { }

  ngOnInit(): void {
    //this.get_details_add_type_matiere_premiere_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_type_matiere_premiere = this.formBuilder.group({
      libelle: ["", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_type_matiere_premiere.controls; }
  // validation du formulaire
  onSubmit_add_type_matiere_premiere() {
    this.submitted = true;
    console.log(this.reactiveForm_add_type_matiere_premiere.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_type_matiere_premiere.invalid) {
      return;
    }
    var type_matiere_premiere = this.reactiveForm_add_type_matiere_premiere.value
    type_matiere_premiere.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_type_matiere_premiere(type_matiere_premiere)
  }
  // vider le formulaire
  onReset_add_type_matiere_premiere() {
    this.submitted = false;
    this.reactiveForm_add_type_matiere_premiere.reset();
  }
  add_type_matiere_premiere(type_matiere_premiere: any) {
    this.loading_add_type_matiere_premiere = true;
    this.api.taf_post("facturation_type_matiere_premiere/add", type_matiere_premiere, (reponse: any) => {
      this.loading_add_type_matiere_premiere = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table type_matiere_premiere. Réponse= ", reponse);
        this.onReset_add_type_matiere_premiere()
        this.api.Swal_success("Opération effectuée avec succés");
        this.cb_add_type_matiere_premiere.emit({
          status: true,
          type_matiere_premiere: reponse.data
        })
      } else {
        console.log("L'opération sur la table type_matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_type_matiere_premiere = false;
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
