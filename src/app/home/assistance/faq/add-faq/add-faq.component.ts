
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-faq',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-faq.component.html',
  styleUrls: ['./add-faq.component.css']
})
export class AddFaqComponent {
  reactiveForm_add_faq !: FormGroup;
  submitted: boolean = false
  loading_add_faq: boolean = false
  form_details: any = {}
  loading_get_details_add_faq_form = false
  @Input()
  one_faq: any = {}
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_faq_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_faq = this.formBuilder.group({
      question: ["", Validators.required],
      reponse: ["", Validators.required],
      categorie: [this.one_faq?.categorie || "", Validators.required],
      ordre_affichage: [""],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_faq.controls; }
  // validation du formulaire
  onSubmit_add_faq() {
    this.submitted = true;
    console.log(this.reactiveForm_add_faq.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_faq.invalid) {
      return;
    }
    var faq = this.reactiveForm_add_faq.value
    this.add_faq(faq)
  }
  // vider le formulaire
  onReset_add_faq() {
    this.submitted = false;
    this.reactiveForm_add_faq.reset();
  }
  add_faq(faq: any) {
    this.loading_add_faq = true;
    this.api.taf_post("faq/add", faq, (reponse: any) => {
      this.loading_add_faq = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
        this.onReset_add_faq()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_faq = false;
    })
  }

  get_details_add_faq_form() {
    this.loading_get_details_add_faq_form = true;
    this.api.taf_post("faq/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_add_faq_form = false;
    }, (error: any) => {
      this.loading_get_details_add_faq_form = false;
    })
  }
}
