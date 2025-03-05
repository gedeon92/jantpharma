
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-caisse-depense',
  templateUrl: './edit-caisse-depense.component.html',
  styleUrls: ['./edit-caisse-depense.component.scss']
})
export class EditCaisseDepenseComponent {
  reactiveForm_edit_caisse_depense !: FormGroup;
  submitted: boolean = false
  loading_edit_caisse_depense: boolean = false
  @Input()
  caisse_depense_to_edit: any = {}
  @Output()
  cb_edit_caisse_depense = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_caisse_depense_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) {

  }
  ngOnInit(): void {
    this.get_details_add_caisse_depense_form()
    this.update_form(this.caisse_depense_to_edit)
  }
  // mise à jour du formulaire
  update_form(caisse_depense_to_edit: any) {
    this.reactiveForm_edit_caisse_depense = this.formBuilder.group({
      montant: [caisse_depense_to_edit.montant],
      motif: [caisse_depense_to_edit.motif],
      id_caisse_pv_caisse_2: [caisse_depense_to_edit.id_caisse_pv_caisse_2],
      date: [caisse_depense_to_edit.date, Validators.required],
      updated_at: [caisse_depense_to_edit.updated_at, Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_caisse_depense.controls; }
  // validation du formulaire
  onSubmit_edit_caisse_depense() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_caisse_depense.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_caisse_depense.invalid) {
      return;
    }
    var caisse_depense = this.reactiveForm_edit_caisse_depense.value
    this.edit_caisse_depense({
      condition: JSON.stringify({ id_caisse_depense: this.caisse_depense_to_edit.id_caisse_depense }),
      data: JSON.stringify(caisse_depense)
    })
  }
  // vider le formulaire
  onReset_edit_caisse_depense() {
    this.submitted = false;
    this.reactiveForm_edit_caisse_depense.reset();
  }
  edit_caisse_depense(caisse_depense: any) {
    this.loading_edit_caisse_depense = true;
    this.api.taf_post("caisse_depense/edit", caisse_depense, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_caisse_depense.emit({
          new_data: JSON.parse(caisse_depense.data)
        })
        console.log("Opération effectuée avec succés sur la table caisse_depense. Réponse= ", reponse);
        this.onReset_edit_caisse_depense()
        alert("Opération effectuée avec succés sur la table caisse_depense")
      } else {
        console.log("L'opération sur la table caisse_depense a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_caisse_depense = false;
    }, (error: any) => {
      this.loading_edit_caisse_depense = false;
    })
  }
  get_details_add_caisse_depense_form() {
    this.loading_get_details_add_caisse_depense_form = true;
    this.api.taf_post("caisse_depense/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_depense. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_depense a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_depense_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_depense_form = false;
    })
  }
}
