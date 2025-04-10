
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-documentation',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-documentation.component.html',
  styleUrls: ['./add-documentation.component.css']
})
export class AddDocumentationComponent {
  reactiveForm_add_documentation !: FormGroup;
  submitted: boolean = false
  loading_add_documentation: boolean = false
  form_details: any = {}
  loading_get_details_add_documentation_form = false
  @Input()
  one_documentation: any = {}
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_documentation_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_documentation = this.formBuilder.group({
      categorie: [this.one_documentation?.categorie || "", Validators.required],
      titre: ["", Validators.required],
      contenu: ["", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_documentation.controls; }
  // validation du formulaire
  onSubmit_add_documentation() {
    this.submitted = true;
    console.log(this.reactiveForm_add_documentation.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_documentation.invalid) {
      return;
    }
    var documentation = this.reactiveForm_add_documentation.value
    this.add_documentation(documentation)
  }
  // vider le formulaire
  onReset_add_documentation() {
    this.submitted = false;
    this.reactiveForm_add_documentation.reset();
  }
  add_documentation(documentation: any) {
    this.loading_add_documentation = true;
    this.api.taf_post("documentation/add", documentation, (reponse: any) => {
      this.loading_add_documentation = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table documentation. Réponse= ", reponse);
        this.onReset_add_documentation()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table documentation a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_documentation = false;
    })
  }

  get_details_add_documentation_form() {
    this.loading_get_details_add_documentation_form = true;
    this.api.taf_post("documentation/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table documentation. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table documentation a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_add_documentation_form = false;
    }, (error: any) => {
      this.loading_get_details_add_documentation_form = false;
    })
  }
}
