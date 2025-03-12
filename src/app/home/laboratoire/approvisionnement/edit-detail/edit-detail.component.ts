import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule,NgSelectModule,CommonModule],
  selector: 'app-edit-detail',
  templateUrl: './edit-detail.component.html',
  styleUrls: ['./edit-detail.component.css']
})
export class EditDetailComponent {
  reactiveForm_edit_detail_approvisionnement !: FormGroup;
  submitted: boolean = false
  loading_edit_detail_approvisionnement: boolean = false
  @Input()
  detail_approvisionnement_to_edit: any = {}
  @Output()
  cb_edit_detail_approvisionnement = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_detail_approvisionnement_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    console.log("detail_approvisionnement_to_edit",this.detail_approvisionnement_to_edit)
    this.get_details_add_detail_approvisionnement_form()
    this.update_form(this.detail_approvisionnement_to_edit)
  }
  // mise à jour du formulaire
  update_form(detail_approvisionnement_to_edit: any) {
    this.reactiveForm_edit_detail_approvisionnement = this.formBuilder.group({
      id_type_oac: [detail_approvisionnement_to_edit.id_type_oac, Validators.required],
      id_approvisionnement: [detail_approvisionnement_to_edit.id_approvisionnement, Validators.required],
      date_heure: [detail_approvisionnement_to_edit.date_heure],
      quantite: [detail_approvisionnement_to_edit.quantite , Validators.required],
      oac_casse: [detail_approvisionnement_to_edit.oac_casse],
      duree_de_stockage: [detail_approvisionnement_to_edit.duree_de_stockage , Validators.required],
      age: [detail_approvisionnement_to_edit.age ,Validators.required],
      lot: [detail_approvisionnement_to_edit.lot, Validators.required]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_detail_approvisionnement.controls; }
  // validation du formulaire
  onSubmit_edit_detail_approvisionnement() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_detail_approvisionnement.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_detail_approvisionnement.invalid) {
      return;
    }
    var detail_approvisionnement = this.reactiveForm_edit_detail_approvisionnement.value
    console.log("detail_approvisionnement",detail_approvisionnement)
    this.edit_detail_approvisionnement({
      condition: JSON.stringify({ id_detail_approvisionnement: this.detail_approvisionnement_to_edit.id_detail_approvisionnement }),
      data: JSON.stringify(detail_approvisionnement)
    })
  }
  // vider le formulaire
  onReset_edit_detail_approvisionnement() {
    this.submitted = false;
    this.reactiveForm_edit_detail_approvisionnement.reset();
  }
  edit_detail_approvisionnement(detail_approvisionnement: any) {
    this.loading_edit_detail_approvisionnement = true;
    this.api.taf_post("detail_approvisionnement/edit", detail_approvisionnement, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_detail_approvisionnement.emit({
          new_data: JSON.parse(detail_approvisionnement.data)
        })
        console.log("Opération effectuée avec succés sur la table detail_approvisionnement. Réponse= ", reponse);
        this.onReset_edit_detail_approvisionnement()
        // alert("Opération effectuée avec succés")
        this.api.Swal_success('Souche modifiée avec succés');
      } else {
        console.log("L'opération sur la table detail_approvisionnement a échoué. Réponse= ", reponse);
        // alert("L'opération a echoué")
        this.api.Swal_error("Erreur de modification de la souche");

      }
      this.loading_edit_detail_approvisionnement = false;
    }, (error: any) => {
      this.loading_edit_detail_approvisionnement = false;
    })
  }
  get_details_add_detail_approvisionnement_form() {
    this.loading_get_details_add_detail_approvisionnement_form = true;
    this.api.taf_post("detail_approvisionnement/get_form_details", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table detail_approvisionnement. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table detail_approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_detail_approvisionnement_form = false;
    }, (error: any) => {
      this.loading_get_details_add_detail_approvisionnement_form = false;
    })
  }
}
