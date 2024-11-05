import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-add-transfert',
  templateUrl: './add-transfert.component.html',
  styleUrl: './add-transfert.component.scss',
})
export class AddTransfertComponent {
  reactiveForm_add_facturation_transfert!: FormGroup;
  submitted: boolean = false;
  loading_add_facturation_transfert: boolean = false;
  form_details: any = {};
  loading_get_details_add_facturation_transfert_form = false;
  constructor(
    private formBuilder: FormBuilder,
    public api: ApiService,
    public activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    this.get_details_edit_facturation_transfert_form();
    this.init_form();
  }
  init_form() {
    this.reactiveForm_add_facturation_transfert = this.formBuilder.group({
      id_entrepot_depart: ['', Validators.required],
      id_entrepot_destination: ['', Validators.required],
      titre: [''],
      // id_matiere_premiere: ['', Validators.required],
      // quantite: ['', Validators.required],
      les_details: this.formBuilder.array([this.createForm()]),
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any {
    return this.reactiveForm_add_facturation_transfert.controls;
  }
  // validation du formulaire
  onSubmit_add_facturation_transfert() {
    this.submitted = true;
    console.log(this.reactiveForm_add_facturation_transfert.value);
    // stop here if form is invalid
    if (this.reactiveForm_add_facturation_transfert.invalid) {
      return;
    }
    var facturation_transfert =
      this.reactiveForm_add_facturation_transfert.value;
    facturation_transfert.id_entreprise =
      this.api.current_entreprise.id_entreprise;
    this.add_facturation_transfert(facturation_transfert);
  }
  // vider le formulaire
  onReset_add_facturation_transfert() {
    this.submitted = false;
    // this.reactiveForm_add_facturation_transfert.reset();
    this.init_form();
  }
  add_facturation_transfert(facturation_transfert: any) {
    this.loading_add_facturation_transfert = true;
    this.api.taf_post(
      'facturation_transfert/add',
      facturation_transfert,
      (reponse: any) => {
        this.loading_add_facturation_transfert = false;
        if (reponse.status) {
          console.log(
            'Opération effectuée avec succés sur la table facturation_transfert. Réponse= ',
            reponse
          );
          this.onReset_add_facturation_transfert();
          this.api.Swal_success('Opération éffectuée avec succés');
          this.activeModal.close(reponse);
        } else {
          console.log(
            "L'opération sur la table facturation_transfert a échoué. Réponse= ",
            reponse
          );
          this.api.Swal_error("L'opération a echoué");
        }
      },
      (error: any) => {
        this.loading_add_facturation_transfert = false;
      }
    );
  }

  get_details_edit_facturation_transfert_form() {
    this.loading_get_details_add_facturation_transfert_form = true;
    this.api.taf_post(
      'facturation_transfert/get_form_details',
      { id_entreprise: this.api.current_entreprise.id_entreprise },
      (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data;
          console.log(
            'Opération effectuée avec succés sur la table facturation_transfert. Réponse= ',
            reponse);
        } else {
          console.log(
            "L'opération sur la table facturation_transfert a échoué. Réponse= ",
            reponse
          );
          this.api.Swal_error("L'opération a echoué");
        }
        this.loading_get_details_add_facturation_transfert_form = false;
      },
      (error: any) => {
        this.loading_get_details_add_facturation_transfert_form = false;
      }
    );
  }

  createForm(): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: ['', Validators.required],
      quantite: ['', Validators.required],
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


}
