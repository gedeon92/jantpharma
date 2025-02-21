import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';

@Component({
  selector: 'app-edit-controle',
  templateUrl: './edit-controle.component.html',
  styleUrl: './edit-controle.component.scss'
})
export class EditControleComponent {
  reactiveForm_edit_centre_controle !: FormGroup;
  submitted: boolean = false
  loading_edit_centre_controle: boolean = false
  @Input()
  centre_controle_to_edit: any = {}

  loading_get_details_edit_centre_controle_form = false
  form_details: any
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    // this.get_details_edit_centre_controle_form()
    this.update_form(this.centre_controle_to_edit)
  }
  // mise à jour du formulaire
  update_form(centre_controle_to_edit: any) {
    this.reactiveForm_edit_centre_controle = this.formBuilder.group({
      date: [moment(centre_controle_to_edit.date).format("YYYY-MM-DD"), Validators.required],
      titre: [centre_controle_to_edit.titre],
      commentaire: [centre_controle_to_edit.commentaire],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_centre_controle.controls; }
  // validation du formulaire
  onSubmit_edit_centre_controle() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_centre_controle.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_centre_controle.invalid) {
      return;
    }
    var centre_controle = this.reactiveForm_edit_centre_controle.value
    this.edit_centre_controle({
      condition: { id_controle: this.centre_controle_to_edit.id_controle },
      data: centre_controle
    })
  }
  // vider le formulaire
  onReset_edit_centre_controle() {
    this.submitted = false;
    this.reactiveForm_edit_centre_controle.reset();
  }
  edit_centre_controle(centre_controle: any) {
    this.loading_edit_centre_controle = true;
    this.api.taf_post("centre_controle/edit", centre_controle, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table centre_controle. Réponse= ", reponse);
        this.onReset_edit_centre_controle()
        alert("Opération effectuée avec succés sur la table centre_controle")
        this.api.Swal_success("Opération effectuée avec succés sur la table centre_controle");
      } else {
        console.log("L'opération sur la table centre_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_edit_centre_controle = false;
    }, (error: any) => {
      this.loading_edit_centre_controle = false;
    })
  }
  get_details_edit_centre_controle_form() {
    this.loading_get_details_edit_centre_controle_form = true;
    this.api.taf_post("centre_controle/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table centre_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table centre_controle a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_centre_controle_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_centre_controle_form = false;
    })
  }
}
