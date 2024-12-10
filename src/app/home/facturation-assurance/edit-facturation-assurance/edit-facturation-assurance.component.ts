
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
@Component({
  selector: 'app-edit-facturation-assurance',
  templateUrl: './edit-facturation-assurance.component.html',
  styleUrls: ['./edit-facturation-assurance.component.scss']
})
export class EditFacturationAssuranceComponent {
  reactiveForm_edit_facturation_assurance !: FormGroup;
  submitted: boolean = false
  loading_edit_facturation_assurance: boolean = false
  @Input()
  facturation_assurance_to_edit: any = {}
  @Output()
  cb_edit_facturation_assurance=new EventEmitter()
  form_details: any = {}
  loading_get_details_add_facturation_assurance_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) { 
      
  }
  ngOnInit(): void {
      this.get_details_add_facturation_assurance_form()
      this.update_form(this.facturation_assurance_to_edit)
  }
  // mise à jour du formulaire
  update_form(facturation_assurance_to_edit:any) {
      this.reactiveForm_edit_facturation_assurance = this.formBuilder.group({
          libelle : [facturation_assurance_to_edit.libelle],
id_entreprise : [facturation_assurance_to_edit.id_entreprise, Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_facturation_assurance .controls; }
  // validation du formulaire
  onSubmit_edit_facturation_assurance() {
      this.submitted = true;
      console.log(this.reactiveForm_edit_facturation_assurance.value)
      // stop here if form is invalid
      if (this.reactiveForm_edit_facturation_assurance.invalid) {
          return;
      }
      var facturation_assurance = this.reactiveForm_edit_facturation_assurance.value
      this.edit_facturation_assurance({
      condition:JSON.stringify({id_facturation_assurance:this.facturation_assurance_to_edit.id_facturation_assurance}),
      data:JSON.stringify(facturation_assurance)
      })
  }
  // vider le formulaire
  onReset_edit_facturation_assurance() {
      this.submitted = false;
      this.reactiveForm_edit_facturation_assurance.reset();
  }
  edit_facturation_assurance(facturation_assurance: any) {
      this.loading_edit_facturation_assurance = true;
      this.api.taf_post("facturation_assurance/edit", facturation_assurance, (reponse: any) => {
          if (reponse.status) {
              this.cb_edit_facturation_assurance.emit({
                  new_data:JSON.parse(facturation_assurance.data)
              })
              console.log("Opération effectuée avec succés sur la table facturation_assurance. Réponse= ", reponse);
              this.onReset_edit_facturation_assurance()
              alert("Opération effectuée avec succés sur la table facturation_assurance")
          } else {
              console.log("L'opération sur la table facturation_assurance a échoué. Réponse= ", reponse);
              alert("L'opération a echoué")
          }
          this.loading_edit_facturation_assurance = false;
      }, (error: any) => {
          this.loading_edit_facturation_assurance = false;
      })
  }
  get_details_add_facturation_assurance_form() {
      this.loading_get_details_add_facturation_assurance_form = true;
      this.api.taf_post("facturation_assurance/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table facturation_assurance. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table facturation_assurance a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_facturation_assurance_form = false;
      }, (error: any) => {
      this.loading_get_details_add_facturation_assurance_form = false;
    })
  }
}
