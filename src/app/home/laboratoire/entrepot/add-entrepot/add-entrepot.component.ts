
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-entrepot',
  templateUrl: './add-entrepot.component.html',
  styleUrls: ['./add-entrepot.component.scss']
})
export class AddEntrepotComponent {
  @Output()
  cb_add_entrepot = new EventEmitter()
  reactiveForm_add_entrepot !: FormGroup;
  submitted: boolean = false
  loading_add_entrepot: boolean = false
  form_details: any = {}
  loading_get_details_add_entrepot_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) { }

  ngOnInit(): void {
    this.get_details_add_entrepot_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_entrepot = this.formBuilder.group({
      id_type_entrepot: ["", Validators.required],
      nom: ["", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_entrepot.controls; }
  // validation du formulaire
  onSubmit_add_entrepot() {
    this.submitted = true;
    console.log(this.reactiveForm_add_entrepot.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_entrepot.invalid) {
      return;
    }
    var entrepot = this.reactiveForm_add_entrepot.value
    entrepot.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_entrepot(entrepot)
  }
  // vider le formulaire
  onReset_add_entrepot() {
    this.submitted = false;
    this.reactiveForm_add_entrepot.reset();
  }
  add_entrepot(entrepot: any) {
    this.loading_add_entrepot = true;
    this.api.taf_post("facturation_entrepot/add", entrepot, (reponse: any) => {
      this.loading_add_entrepot = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table entrepot. Réponse= ", reponse);
        this.onReset_add_entrepot()
        this.api.Swal_success("Opération effectuée avec succés");
        this.cb_add_entrepot.emit({
          status: true,
          entrepot: reponse.data
        })
      } else {
        console.log("L'opération sur la table entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_entrepot = false;
    })
  }

  get_details_add_entrepot_form() {
    this.loading_get_details_add_entrepot_form = true;
    this.api.taf_post("facturation_entrepot/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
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
