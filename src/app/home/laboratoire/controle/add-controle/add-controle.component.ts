import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-add-controle',
  templateUrl: './add-controle.component.html',
  styleUrl: './add-controle.component.scss'
})
export class AddControleComponent {
  reactiveForm_add_facturation_controle !: FormGroup;
  submitted: boolean = false
  loading_add_facturation_controle: boolean = false
  form_details: any = {}
  loading_get_details_add_facturation_controle_form = false
  loading_get_details = false
  @Input() min_date: any;
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService,public api1:ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details()
    this.init_form()
    console.log("hihihi", this.min_date)
  }
  init_form() {
    this.reactiveForm_add_facturation_controle = this.formBuilder.group({
      date: [this.api1.format_current_date().jma3, Validators.required],
      titre: [""],
      commentaire: [""],
      // les_details: this.formBuilder.array([this.createForm()]),
    });
  }
  createForm(): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: ["", Validators.required],
      quantite: [1, Validators.required],
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  onAddForm() {
    (this.f.les_details as FormArray).push(this.createForm());
  }


  // Supprimer un formulaire de matière première du tableau
  onRemoveForm(index: number) {
    (this.f.les_details as FormArray).removeAt(index);
  }
  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_facturation_controle.controls; }
  // validation du formulaire
  onSubmit_add_facturation_controle() {
    this.submitted = true;
    console.log(this.reactiveForm_add_facturation_controle.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_facturation_controle.invalid) {
      return;
    }
    var facturation_controle = this.reactiveForm_add_facturation_controle.value
    facturation_controle.id_entreprise = this.api.current_entreprise.id_entreprise
    this.add_facturation_controle(facturation_controle)
  }
  // vider le formulaire
  onReset_add_facturation_controle() {
    this.submitted = false;
    this.reactiveForm_add_facturation_controle.reset();
  }
  add_facturation_controle(facturation_controle: any) {
    this.loading_add_facturation_controle = true;
    this.api.taf_post("facturation_controle/add", facturation_controle, (reponse: any) => {
      this.loading_add_facturation_controle = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
        this.onReset_add_facturation_controle()
        this.api.Swal_success('Opération éffectuée avec succés');
        // this.api.Swal_success('Opération éffectuée avec succés');
        this.activeModal.close({
          status: true,
          data: reponse.data
        })
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_facturation_controle = false;
    })
  }
  get_details() {
    this.loading_get_details = true;
    this.api.taf_post("facturation_controle/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details = false;
    }, (error: any) => {
      this.loading_get_details = false;
    })
  }
  on_change(one_detail_control: any) {
    if (one_detail_control.value.id_matiere_premiere) {
      let dernier_prix = this.form_details.les_facturation_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere);
      console.log("dernier_prix", dernier_prix);
      if (dernier_prix) {
        one_detail_control.patchValue({ prix_ui: dernier_prix.prix || dernier_prix.prix_defaut });
      }
      console.log("one_detail_control", one_detail_control);
    }
  }
}
