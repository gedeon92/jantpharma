
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-caisse-caisse',
  templateUrl: './edit-caisse-caisse.component.html',
  styleUrls: ['./edit-caisse-caisse.component.scss']
})
export class EditCaisseCaisseComponent {
  reactiveForm_edit_caisse_caisse !: FormGroup;
  submitted: boolean = false
  loading_edit_caisse_caisse: boolean = false
  @Input()
  caisse_caisse_to_edit: any = {}
  @Output()
  cb_edit_caisse_caisse=new EventEmitter()
  form_details: any = {}
  loading_get_details_add_caisse_caisse_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) {

  }
  ngOnInit(): void {
      this.get_details_add_caisse_caisse_form()
      this.update_form(this.caisse_caisse_to_edit)
  }
  // mise à jour du formulaire
  update_form(caisse_caisse_to_edit:any) {
      this.reactiveForm_edit_caisse_caisse = this.formBuilder.group({
          id_utilisateur_entreprise : [caisse_caisse_to_edit.id_utilisateur_entreprise],
libelle : [caisse_caisse_to_edit.libelle],
updated_at : [caisse_caisse_to_edit.updated_at, Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_caisse_caisse .controls; }
  // validation du formulaire
  onSubmit_edit_caisse_caisse() {
      this.submitted = true;
      console.log(this.reactiveForm_edit_caisse_caisse.value)
      // stop here if form is invalid
      if (this.reactiveForm_edit_caisse_caisse.invalid) {
          return;
      }
      var caisse_caisse = this.reactiveForm_edit_caisse_caisse.value
      this.edit_caisse_caisse({
      condition:JSON.stringify({id_caisse_caisse:this.caisse_caisse_to_edit.id_caisse_caisse}),
      data:JSON.stringify(caisse_caisse)
      })
  }
  // vider le formulaire
  onReset_edit_caisse_caisse() {
      this.submitted = false;
      this.reactiveForm_edit_caisse_caisse.reset();
  }
  edit_caisse_caisse(caisse_caisse: any) {
      this.loading_edit_caisse_caisse = true;
      this.api.taf_post("caisse_caisse/edit", caisse_caisse, (reponse: any) => {
          if (reponse.status) {
              this.cb_edit_caisse_caisse.emit({
                  new_data:JSON.parse(caisse_caisse.data)
              })
              console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
              this.onReset_edit_caisse_caisse()
              alert("Opération effectuée avec succés sur la table caisse_caisse")
          } else {
              console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
              alert("L'opération a echoué")
          }
          this.loading_edit_caisse_caisse = false;
      }, (error: any) => {
          this.loading_edit_caisse_caisse = false;
      })
  }
  get_details_add_caisse_caisse_form() {
      this.loading_get_details_add_caisse_caisse_form = true;
      this.api.taf_post("caisse_caisse/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_caisse_caisse_form = false;
      }, (error: any) => {
      this.loading_get_details_add_caisse_caisse_form = false;
    })
  }
}
