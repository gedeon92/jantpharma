
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-edit-documentation',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './edit-documentation.component.html',
  styleUrls: ['./edit-documentation.component.css']
})
export class EditDocumentationComponent {
  reactiveForm_edit_documentation !: FormGroup;
  submitted: boolean = false
  loading_edit_documentation: boolean = false
  @Input()
  documentation_to_edit: any = {}
  form_details: any = {}
  loading_get_details_edit_documentation_form = false
  constructor(private formBuilder: FormBuilder, public api: AssistanceApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_edit_documentation_form()
    this.update_form(this.documentation_to_edit)
  }
  // mise à jour du formulaire
  update_form(documentation_to_edit: any) {
    this.reactiveForm_edit_documentation = this.formBuilder.group({
      categorie: [documentation_to_edit.categorie, Validators.required],
      titre: [documentation_to_edit.titre, Validators.required],
      contenu: [documentation_to_edit.contenu, Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_documentation.controls; }
  // validation du formulaire
  onSubmit_edit_documentation() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_documentation.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_documentation.invalid) {
      return;
    }
    var documentation = this.reactiveForm_edit_documentation.value
    this.edit_documentation({
      condition: JSON.stringify({ id_documentation: this.documentation_to_edit.id_documentation }),
      data: JSON.stringify(documentation)
    })
  }
  // vider le formulaire
  onReset_edit_documentation() {
    this.submitted = false;
    this.reactiveForm_edit_documentation.reset();
  }
  edit_documentation(documentation: any) {
    console.log(documentation);
    
    this.loading_edit_documentation = true;
    this.api.taf_post("documentation/edit", documentation, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close(reponse)
        console.log("Opération effectuée avec succés sur la table documentation. Réponse= ", reponse);
        //this.onReset_edit_documentation()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table documentation a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_documentation = false;
    }, (error: any) => {
      this.loading_edit_documentation = false;
    })
  }
  get_details_edit_documentation_form() {
    this.loading_get_details_edit_documentation_form = true;
    this.api.taf_post("documentation/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table documentation. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table documentation a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_edit_documentation_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_documentation_form = false;
    })
  }
}
