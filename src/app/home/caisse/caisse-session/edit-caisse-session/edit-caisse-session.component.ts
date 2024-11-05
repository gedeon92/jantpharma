
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-caisse-session',
  templateUrl: './edit-caisse-session.component.html',
  styleUrls: ['./edit-caisse-session.component.scss']
})
export class EditCaisseSessionComponent {
  reactiveForm_edit_caisse_session !: FormGroup;
  submitted: boolean = false
  loading_edit_caisse_session: boolean = false
  @Input()
  caisse_session_to_edit: any = {}
  @Output()
  cb_edit_caisse_session=new EventEmitter()
  form_details: any = {}
  loading_get_details_add_caisse_session_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) {

  }
  ngOnInit(): void {
      this.get_details_add_caisse_session_form()
      this.update_form(this.caisse_session_to_edit)
  }
  // mise à jour du formulaire
  update_form(caisse_session_to_edit:any) {
      this.reactiveForm_edit_caisse_session = this.formBuilder.group({
          id_utilisateur_entreprise : [caisse_session_to_edit.id_utilisateur_entreprise],
titre : [caisse_session_to_edit.titre, Validators.required],
description : [caisse_session_to_edit.description, Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_caisse_session .controls; }
  // validation du formulaire
  onSubmit_edit_caisse_session() {
      this.submitted = true;
      console.log(this.reactiveForm_edit_caisse_session.value)
      // stop here if form is invalid
      if (this.reactiveForm_edit_caisse_session.invalid) {
          return;
      }
      var caisse_session = this.reactiveForm_edit_caisse_session.value
      this.edit_caisse_session({
      condition:JSON.stringify({id_caisse_session:this.caisse_session_to_edit.id_caisse_session}),
      data:JSON.stringify(caisse_session)
      })
  }
  // vider le formulaire
  onReset_edit_caisse_session() {
      this.submitted = false;
      this.reactiveForm_edit_caisse_session.reset();
  }
  edit_caisse_session(caisse_session: any) {
      this.loading_edit_caisse_session = true;
      this.api.taf_post("caisse_session/edit", caisse_session, (reponse: any) => {
          if (reponse.status) {
              this.cb_edit_caisse_session.emit({
                  new_data:JSON.parse(caisse_session.data)
              })
              console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
              this.onReset_edit_caisse_session()
              alert("Opération effectuée avec succés sur la table caisse_session")
          } else {
              console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
              alert("L'opération a echoué")
          }
          this.loading_edit_caisse_session = false;
      }, (error: any) => {
          this.loading_edit_caisse_session = false;
      })
  }
  get_details_add_caisse_session_form() {
      this.loading_get_details_add_caisse_session_form = true;
      this.api.taf_post("caisse_session/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_caisse_session_form = false;
      }, (error: any) => {
      this.loading_get_details_add_caisse_session_form = false;
    })
  }
}
