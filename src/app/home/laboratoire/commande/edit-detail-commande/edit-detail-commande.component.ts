
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule],
  selector: 'app-edit-detail-commande',
  templateUrl: './edit-detail-commande.component.html',
  styleUrls: ['./edit-detail-commande.component.scss']
})
export class EditDetailCommandeComponent {
  reactiveForm_edit_detail_commande !: FormGroup;
  les_types_de_paiement: any[] = [
    {
      id: "Especes", libelle: "Especes"
    },
    {
      id: "Cheque", libelle: "Cheque"
    },
    {
      id: "Carte bancaire", libelle: "Carte bancaire"
    },
    {
      id: "Wave", libelle: "Wave"
    },
    {
      id: "Orande Money", libelle: "Orange Money"
    },
    {
      id: "Free Money", libelle: "Free Money"
    }
  ]
  submitted: boolean = false
  loading_edit_detail_commande: boolean = false
  @Input()
  detail_commande_to_edit: any = {}
  @Output()
  cb_edit_detail_commande = new EventEmitter()
  form_details: any = {}
  loading_get_details_add_detail_commande_form = false
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService) {

  }
  ngOnInit(): void {
    // this.get_details_add_detail_commande_form()
    console.log("detail_commande_to_edit", this.detail_commande_to_edit)
    this.update_form(this.detail_commande_to_edit)
  }
  // mise à jour du formulaire
  update_form(detail_commande_to_edit: any) {
    this.reactiveForm_edit_detail_commande = this.formBuilder.group({
      type_de_paiement: [detail_commande_to_edit.type_de_paiement],
      accompte: [detail_commande_to_edit.accompte],
      reference: [detail_commande_to_edit.reference]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_detail_commande.controls; }
  // validation du formulaire
  onSubmit_edit_detail_commande() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_detail_commande.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_detail_commande.invalid) {
      return;
    }
    var detail_commande = this.reactiveForm_edit_detail_commande.value
    console.log("detail_commande", detail_commande)
    this.edit_detail_commande({
      condition: { id_detail_commande: this.detail_commande_to_edit.id_detail_commande },
      data: detail_commande
    })
  }
  // vider le formulaire
  onReset_edit_detail_commande() {
    this.submitted = false;
    this.reactiveForm_edit_detail_commande.reset();
  }
  edit_detail_commande(detail_commande: any) {
    this.loading_edit_detail_commande = true;
    this.api.taf_post("facturation_detail_commande/edit", detail_commande, (reponse: any) => {
      if (reponse.status) {
        this.cb_edit_detail_commande.emit({
          new_data: detail_commande.data
        })
        console.log("Opération effectuée avec succés sur la table detail_commande. Réponse= ", reponse);
        this.onReset_edit_detail_commande()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table detail_commande a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_detail_commande = false;
    }, (error: any) => {
      this.loading_edit_detail_commande = false;
    })
  }
  get_details_add_detail_commande_form() {
    this.loading_get_details_add_detail_commande_form = true;
    this.api.taf_post("detail_commande/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table detail_commande. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table detail_commande a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_details_add_detail_commande_form = false;
    }, (error: any) => {
      this.loading_get_details_add_detail_commande_form = false;
    })
  }
}
