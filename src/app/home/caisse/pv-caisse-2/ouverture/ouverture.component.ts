import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { InputNumberModule } from 'primeng/inputnumber';
import moment from 'moment';

@Component({
  selector: 'app-ouverture',
  standalone: true,
  imports: [CommonModule , ReactiveFormsModule , NgSelectModule , InputNumberModule],
  templateUrl: './ouverture.component.html',
  styleUrl: './ouverture.component.scss'
})
export class OuvertureComponent {
  reactiveForm_add_caisse_pv_caisse_2 !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_pv_caisse_2: boolean = false
  form_details: any = {}
  loading_get_details_add_caisse_pv_caisse_2_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    // this.get_details_add_caisse_pv_caisse_2_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_caisse_pv_caisse_2 = this.formBuilder.group({
      jour: [moment().format("YYYY-MM-DD"), Validators.required],
      // id_caisse: ["", Validators.required],
      fond_de_caisse: ["", Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_pv_caisse_2.controls; }
  // validation du formulaire
  onSubmit_add_caisse_pv_caisse_2() {
    this.submitted = true;
    console.log(this.reactiveForm_add_caisse_pv_caisse_2.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_caisse_pv_caisse_2.invalid) {
      return;
    }
    var caisse_pv_caisse_2 = this.reactiveForm_add_caisse_pv_caisse_2.value
    caisse_pv_caisse_2.id_utilisateur = this.api.current_entreprise.id_utilisateur
    caisse_pv_caisse_2.id_entreprise = this.api.current_entreprise.id_entreprise
    console.log("caisse_pv_caisse_2",caisse_pv_caisse_2)
    this.add_caisse_pv_caisse_2(caisse_pv_caisse_2)
  }
  // vider le formulaire
  onReset_add_caisse_pv_caisse_2() {
    this.submitted = false;
    this.reactiveForm_add_caisse_pv_caisse_2.reset();
  }
  add_caisse_pv_caisse_2(caisse_pv_caisse_2: any) {
    this.loading_add_caisse_pv_caisse_2 = true;
    this.api.taf_post("caisse_pv_caisse_2/add", caisse_pv_caisse_2, (reponse: any) => {
      this.loading_add_caisse_pv_caisse_2 = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse_2. Réponse= ", reponse);
        this.onReset_add_caisse_pv_caisse_2()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
        })
      } else {
        console.log("L'opération sur la table caisse_pv_caisse_2 a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_caisse_pv_caisse_2 = false;
    })
  }
  get_details_add_caisse_pv_caisse_2_form() {
    this.loading_get_details_add_caisse_pv_caisse_2_form = true;
    this.api.taf_post("caisse_pv_caisse_2/get_form_details", {"id_entreprise" :
      this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_pv_caisse_2_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_pv_caisse_2_form = false;
    })
  }
}
