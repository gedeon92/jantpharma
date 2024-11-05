
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-type-entrepot',
  templateUrl: './edit-type-entrepot.component.html',
  styleUrls: ['./edit-type-entrepot.component.scss']
})
export class EditTypeEntrepotComponent {
  reactiveForm_edit_type_entrepot !: FormGroup;
  submitted: boolean = false
  loading_edit_type_entrepot: boolean = false
  @Input()
  type_entrepot_to_edit: any = {}
  @Output()
  cb_edit_type_entrepot=new EventEmitter()
  form_details: any = {}
  loading_get_details_add_type_entrepot_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) {

  }
  ngOnInit(): void {
      this.get_details_add_type_entrepot_form()
      this.update_form(this.type_entrepot_to_edit)
  }
  // mise à jour du formulaire
  update_form(type_entrepot_to_edit:any) {
      this.reactiveForm_edit_type_entrepot = this.formBuilder.group({
          libelle : [type_entrepot_to_edit.libelle, Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_type_entrepot .controls; }
  // validation du formulaire
  onSubmit_edit_type_entrepot() {
      this.submitted = true;
      console.log(this.reactiveForm_edit_type_entrepot.value)
      // stop here if form is invalid
      if (this.reactiveForm_edit_type_entrepot.invalid) {
          return;
      }
      var type_entrepot = this.reactiveForm_edit_type_entrepot.value
      this.edit_type_entrepot({
      condition:JSON.stringify({id_type_entrepot:this.type_entrepot_to_edit.id_type_entrepot}),
      data:JSON.stringify(type_entrepot)
      })
  }
  // vider le formulaire
  onReset_edit_type_entrepot() {
      this.submitted = false;
      this.reactiveForm_edit_type_entrepot.reset();
  }
  edit_type_entrepot(type_entrepot: any) {
      this.loading_edit_type_entrepot = true;
      this.api.taf_post("facturation_type_entrepot/edit", type_entrepot, (reponse: any) => {
          if (reponse.status) {
              this.cb_edit_type_entrepot.emit({
                  new_data:JSON.parse(type_entrepot.data)
              })
              console.log("Opération effectuée avec succés sur la table type_entrepot. Réponse= ", reponse);
              this.onReset_edit_type_entrepot()
              this.api.Swal_success("Opération effectuée avec succés");
          } else {
              console.log("L'opération sur la table type_entrepot a échoué. Réponse= ", reponse);
              alert("L'opération a echoué")
          }
          this.loading_edit_type_entrepot = false;
      }, (error: any) => {
          this.loading_edit_type_entrepot = false;
      })
  }
  get_details_add_type_entrepot_form() {
      this.loading_get_details_add_type_entrepot_form = true;
      this.api.taf_post("facturation_type_entrepot/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table type_entrepot. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table type_entrepot a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_type_entrepot_form = false;
      }, (error: any) => {
      this.loading_get_details_add_type_entrepot_form = false;
    })
  }
}
