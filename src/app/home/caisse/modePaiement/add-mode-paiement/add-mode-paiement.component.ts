import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  selector: 'app-add-mode-paiement',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule , NgSelectModule],
  templateUrl: './add-mode-paiement.component.html',
  styleUrl: './add-mode-paiement.component.scss'
})
export class AddModePaiementComponent {
  reactiveForm_add_caisse_espece !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_espece: boolean = false
  form_details: any = {}
  loading_get_details_add_caisse_espece_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_caisse_espece_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_caisse_espece = this.formBuilder.group({
      nom_espece: ["", Validators.required],
      id_devise: ["", Validators.required],
      id_type_espece: ["", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_espece.controls; }
  // validation du formulaire
  onSubmit_add_caisse_espece() {
    this.submitted = true;
    console.log(this.reactiveForm_add_caisse_espece.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_caisse_espece.invalid) {
      return;
    }
    var caisse_espece = this.reactiveForm_add_caisse_espece.value
    caisse_espece.id_utilisateur_entreprise = this.api.current_entreprise.id_utilisateur_entreprise
    this.add_caisse_espece(caisse_espece)
  }
  // vider le formulaire
  onReset_add_caisse_espece() {
    this.submitted = false;
    this.reactiveForm_add_caisse_espece.reset();
  }
  add_caisse_espece(caisse_espece: any) {
    this.loading_add_caisse_espece = true;
    this.api.taf_post("caisse_espece/add", caisse_espece, (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_espece. Réponse= ", reponse);
        this.onReset_add_caisse_espece()
        this.api.Swal_success("Operation ajouté avec succés")
        this.activeModal.close({
          status: true,
          utilisateur: reponse.data
        })
      } else {
        console.log("L\'opération sur la table caisse_espece a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_add_caisse_espece = false;
    }, (error: any) => {
      this.loading_add_caisse_espece = false;
    })
  }
  get_details_add_caisse_espece_form() {
    this.loading_get_details_add_caisse_espece_form = true;
    this.api.taf_post("caisse_espece/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_espece. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_espece a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_espece_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_espece_form = false;
    })
  }
}
