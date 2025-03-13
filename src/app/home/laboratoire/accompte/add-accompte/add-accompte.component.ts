import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-accompte',
  templateUrl: './add-accompte.component.html',
  styleUrl: './add-accompte.component.scss'
})
export class AddAccompteComponent {
  reactiveForm_add_accompte !: FormGroup;
  submitted: boolean = false
  loading_add_accompte: boolean = false
  form_details: any = {}
  loading_get_details_add_accompte_form = false
  @Input()
  commande_to_edit: any = {}
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_acompte_form();

  }
  init_form() {
    this.reactiveForm_add_accompte = this.formBuilder.group({
      date_heure: [moment().format("YYYY-MM-DD"), Validators.required],
      tva: [this.commande_to_edit.tva,],
      les_modes: this.formBuilder.array([this.createForm()]),
    });
  }
  createForm(): FormGroup {
    return this.formBuilder.group({
      id_mode_de_paiement: ["", Validators.required],
      montant: ["", Validators.required]
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  onAddForm() {
    (this.f.les_modes as FormArray).push(this.createForm());
  }
  onRemoveForm(index: number) {
    (this.f.les_modes as FormArray).removeAt(index);
  }
  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_accompte.controls; }
  // validation du formulaire
  onSubmit_add_accompte() {
    this.submitted = true;
    // console.log(this.reactiveForm_add_accompte.value)
    let total_somme = this.reactiveForm_add_accompte.value.les_modes?.reduce((prev: number, actu: any) => {
      return prev + +actu.montant
    }, 0)
    if (total_somme > this.commande_to_edit.reste_a_payer) {
      this.api.Swal_info("l'acompte est supérieur à la somme dûe");
      return;
    }
    // stop here if form is invalid
    if (this.reactiveForm_add_accompte.invalid) {
      return;
    }
    var accompte = this.reactiveForm_add_accompte.value
    accompte.id_entreprise = this.api.current_entreprise.id_entreprise
    accompte.id_commande = this.commande_to_edit.id_commande
    accompte.les_modes = accompte.les_modes.map((one: any) => {
      one.id_compte = ""
      if (one.id_mode_de_paiement == "compte") {
        one.id_compte = this.form_details.compte_client[0]?.id_compte
        one.id_mode_de_paiement = ""
      }
      return one
    })
    console.log("accompte", accompte)
    this.add_accompte(accompte)
  }
  // vider le formulaire
  onReset_add_accompte() {
    this.submitted = false;
    this.reactiveForm_add_accompte.reset();
  }
  add_accompte(accompte: any) {
    this.loading_add_accompte = true;
    this.api.taf_post("accompte/add3", accompte, (reponse: any) => {
      this.loading_add_accompte = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table accompte. Réponse= ", reponse);
        this.onReset_add_accompte()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table accompte a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_accompte = false;
    })
  }

  get_details_add_acompte_form() {
    this.loading_get_details_add_accompte_form = true;
    this.api.taf_post("accompte/get_form_details", { id_client: this.commande_to_edit.id_client }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        this.init_form()
        console.log("Opération effectuée avec succés sur la table acompte. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table acompte a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_accompte_form = false;
    }, (error: any) => {
      this.loading_get_details_add_accompte_form = false;
    })
  }
  new_montant() {
    if (this.reactiveForm_add_accompte.value.tva == true) {
      this.commande_to_edit.montant_tva = +this.commande_to_edit.montant_a_payer * 0.18
      this.commande_to_edit.montant_ttc = +this.commande_to_edit.montant_a_payer + +this.commande_to_edit.montant_tva
      console.log("commande_to_edit", this.commande_to_edit)
    }
  }
}
