
import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-matiere-premiere',
  templateUrl: './add-matiere-premiere.component.html',
  styleUrls: ['./add-matiere-premiere.component.scss']
})
export class AddMatierePremiereComponent {
  reactiveForm_add_matiere_premiere !: FormGroup;
  submitted: boolean = false
  loading_add_matiere_premiere: boolean = false
  form_details: any = {}
  loading_get_details_add_matiere_premiere_form = false
  information_facultatives = false

  stats: any = {
    montant_total: 0,
    devise: {
      titre: "FCFA",
      symbole: "f"
    }
  }
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_matiere_premiere_form()
    this.init_form()
  }

  init_form() {
    this.reactiveForm_add_matiere_premiere = this.formBuilder.group({
      id_type_matiere_premiere: [""],
      libelle: ["", Validators.required],
      unite_de_mesure: ["Unité"],
      prix_defaut: ["", Validators.required],
      id_entrepot: [""],
      prix_achat: ["", Validators.required],
      code_cip: [""],
      marque: [""],
    });
    this.reactiveForm_add_matiere_premiere.valueChanges.subscribe((data: any) => {
      // mettre = jour la devise
      if (data.id_devise == '1') {
        this.stats.devise = {
          titre: "FCFA",
          symbole: "f"
        }
      } else {
        this.stats.devise = this.form_details.les_facturation_devises.find((one: any) => one.id_devise == data.id_devise)
      }
    })
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_matiere_premiere.controls; }
  // validation du formulaire
  onSubmit_add_matiere_premiere() {
    this.submitted = true;
    console.log(this.reactiveForm_add_matiere_premiere.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_matiere_premiere.invalid) {
      return;
    }
    var matiere_premiere = this.reactiveForm_add_matiere_premiere.value
    matiere_premiere.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_matiere_premiere(matiere_premiere)
  }

  // vider le formulaire
  onReset_add_matiere_premiere() {
    this.submitted = false;
    this.reactiveForm_add_matiere_premiere.reset();
  }

  add_matiere_premiere(matiere_premiere: any) {
    this.loading_add_matiere_premiere = true;
    this.api.taf_post("facturation_matiere_premiere/add", matiere_premiere, (reponse: any) => {
      this.loading_add_matiere_premiere = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
        this.onReset_add_matiere_premiere()
        this.api.Swal_success("Opération effectuée avec succés");
        this.activeModal.close(reponse)

      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_matiere_premiere = false;
    })
  }

  get_details_add_matiere_premiere_form() {
    this.loading_get_details_add_matiere_premiere_form = true;
    this.api.taf_post("facturation_matiere_premiere/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table matiere_premiere. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_matiere_premiere_form = false;
    }, (error: any) => {
      this.loading_get_details_add_matiere_premiere_form = false;
    })
  }
}
