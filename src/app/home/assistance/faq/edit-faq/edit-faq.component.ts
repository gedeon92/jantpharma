
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-edit-faq',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './edit-faq.component.html',
  styleUrls: ['./edit-faq.component.css']
})
export class EditFaqComponent {
  reactiveForm_edit_faq !: FormGroup;
  submitted: boolean = false
  loading_edit_faq: boolean = false
  @Input()
  faq_to_edit: any = {}
  form_details: any = {}
  loading_get_details_edit_faq_form = false
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_edit_faq_form()
    this.update_form(this.faq_to_edit)
  }
  // mise à jour du formulaire
  update_form(faq_to_edit: any) {
    this.reactiveForm_edit_faq = this.formBuilder.group({
      question: [faq_to_edit.question, Validators.required],
      reponse: [faq_to_edit.reponse, Validators.required],
      categorie: [faq_to_edit.categorie],
      ordre_affichage: [faq_to_edit.ordre_affichage],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_faq.controls; }
  // validation du formulaire
  onSubmit_edit_faq() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_faq.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_faq.invalid) {
      return;
    }
    var faq = this.reactiveForm_edit_faq.value
    this.edit_faq({
      condition: JSON.stringify({ id_faq: this.faq_to_edit.id_faq }),
      data: JSON.stringify(faq)
    })
  }
  // vider le formulaire
  onReset_edit_faq() {
    this.submitted = false;
    this.reactiveForm_edit_faq.reset();
  }
  edit_faq(faq: any) {
    this.loading_edit_faq = true;
    this.api.taf_post("faq/edit", faq, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
        //this.onReset_edit_faq()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_faq = false;
    }, (error: any) => {
      this.loading_edit_faq = false;
    })
  }
  get_details_edit_faq_form() {
    this.loading_get_details_edit_faq_form = true;
    this.api.taf_post("faq/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_edit_faq_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_faq_form = false;
    })
  }
}
