import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-edit-accompte',
  templateUrl: './edit-accompte.component.html',
  styleUrl: './edit-accompte.component.scss'
})
export class EditAccompteComponent {
  reactiveForm_edit_accompte !: FormGroup;
  submitted: boolean = false
  loading_edit_accompte: boolean = false
  @Input()
  accompte_to_edit: any = {}
  @Input()
  id_client: any
  form_details: any = {}
  loading_get_details_edit_accompte_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }
  ngOnInit(): void {
    console.log("accompte_to_edit", this.accompte_to_edit)
    this.get_details_add_acompte_form()
  }
  // mise à jour du formulaire
  update_form(accompte_to_edit: any) {
    this.reactiveForm_edit_accompte = this.formBuilder.group({
      id_mode_de_paiement: [
        accompte_to_edit.id_compte ? "compte" :
          accompte_to_edit.id_mode_de_paiement,
        Validators.required],
      montant: [accompte_to_edit.v_accompte, Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_accompte.controls; }
  // validation du formulaire
  onSubmit_edit_accompte() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_accompte.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_accompte.invalid) {
      return;
    }
    var accompte = this.reactiveForm_edit_accompte.value
    if (accompte.id_mode_de_paiement == "compte") {
      accompte.id_compte = this.accompte_to_edit.id_compte
      accompte.id_mode_de_paiement = ""
    }
    console.log("accompte", accompte)
    this.edit_accompte({
      condition: { id_accompte: this.accompte_to_edit.id_accompte },
      data: accompte
    })
  }
  // vider le formulaire
  onReset_edit_accompte() {
    this.submitted = false;
    this.reactiveForm_edit_accompte.reset();
  }
  edit_accompte(accompte: any) {
    this.loading_edit_accompte = true;
    this.api.taf_post("accompte/edit", accompte, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close({
          status: true
        })
        console.log("Opération effectuée avec succés sur la table accompte. Réponse= ", reponse);
        this.onReset_edit_accompte()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table accompte a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_edit_accompte = false;
    }, (error: any) => {
      this.loading_edit_accompte = false;
    })
  }
  get_details_add_acompte_form() {
    this.loading_get_details_edit_accompte_form = true;
    this.api.taf_post("accompte/get_form_details", { id_client: this.id_client }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        this.update_form(this.accompte_to_edit)
        console.log("Opération effectuée avec succés sur la table acompte. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table acompte a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_accompte_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_accompte_form = false;
    })
  }
}
