
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule,NgSelectModule,CommonModule],
  selector: 'app-edit-approvisionnement',
  templateUrl: './edit-approvisionnement.component.html',
  styleUrls: ['./edit-approvisionnement.component.css']
})
export class EditApprovisionnementComponent {
  reactiveForm_edit_approvisionnement !: FormGroup;
  submitted: boolean = false
  loading_edit_approvisionnement: boolean = false
  form_details: any = {};
  list: any[] = [];
  loading_get_details_edit_approvisionnement_form = false
  userConneceted: any;
  show_matiere_premiere: boolean = true;
  @Input()
  approvisionnement_to_edit: any
  stats: any = {
    montant_total: 0,
    devise: {
      titre: "FCFA",
      symbole: "f"
    }
  }
  constructor(private formBuilder: FormBuilder, public api: LaboratoireService, public activeModal: NgbActiveModal) { }


  ngOnInit(): void {
    this.userConneceted = this.api.token.user_connected
    this.get_details_edit_approvisionnement_form()
    this.init_form()
  }

  init_form() {
    this.reactiveForm_edit_approvisionnement = this.formBuilder.group({
      bon_de_livraison: [this.approvisionnement_to_edit.bon_de_livraison],
      date_arrivee: [moment(this.approvisionnement_to_edit.date_arrivee).format("YYYY-MM-DD"), Validators.required],
      id_fournisseur: [this.approvisionnement_to_edit.id_fournisseur, Validators.required],
      id_etat_approvisionnement: [this.approvisionnement_to_edit.id_etat_approvisionnement, Validators.required],
      // id_devise: [this.approvisionnement_to_edit.id_devise||"1", Validators.required],
      // les_details: this.formBuilder.array(this.approvisionnement_to_edit.les_details.map((one: any) => this.createForm(one)))
    });
    this.stats.montant_total = this.f.les_details.value.reduce((res: number, actu: any) => {
      res += actu.prix_unitaire * actu.quantite
      return res
    }, 0)
    this.stats.montant_total_devise = this.f.les_details.value.reduce((res: number, actu: any) => {
      res += actu.prix_unitaire_devise * actu.quantite
      return res
    }, 0)
    this.reactiveForm_edit_approvisionnement.valueChanges.subscribe((data: any) => {
      console.log("data = ", data)
      this.stats.montant_total = data.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_unitaire * actu.quantite
        return res
      }, 0)
      this.stats.montant_total_devise = data.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_unitaire_devise * actu.quantite
        return res
      }, 0)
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
  // Fonction pour créer un nouveau formulaire de matière premiere
  createForm(one?: any): FormGroup {
    console.log("createForm = ",one)
    return this.formBuilder.group({
      id_matiere_premiere: [one?.id_matiere_premiere||"", Validators.required],
      id_entrepot: [one?.id_entrepot||"", Validators.required],
      id_fournisseur: [one?.id_fournisseur||""],
      quantite: [one?.quantite||"", Validators.required],
      prix_unitaire: [one?.prix_unitaire||""],
      prix_unitaire_devise: [one?.prix_unitaire_devise||""],
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  oneditForm() {
    (this.f.les_details as FormArray).push(this.createForm());
  }

  // Supprimer un formulaire de matière première du tableau
  onRemoveForm(index: number) {
    if (this.f.les_details.length > 1) {
      (this.f.les_details as FormArray).removeAt(index);
    } else {
      this.api.Swal_error('Il faut avoir au moins un produit pour effectuer un approvisionnement.')
    }
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_approvisionnement.controls; }

  type_is_selected(mp: any) {
    this.list = this.list.filter((elt: any) => elt !== mp);
    console.log(this.list);
  }

  // validation du formulaire
  onSubmit_edit_approvisionnement() {
    this.submitted = true;
    if (this.reactiveForm_edit_approvisionnement.invalid) {
      return;
    }
    var approvisionnement = this.reactiveForm_edit_approvisionnement.value;
    approvisionnement.id_entreprise = this.api.current_entreprise.id_entreprise
    console.log("approvisionnement", approvisionnement)
    this.edit_approvisionnement({
      condition: { id_approvisionnement: this.approvisionnement_to_edit.id_approvisionnement },
      data: approvisionnement
    })
  }

  // vider le formulaire
  onReset_edit_approvisionnement() {
    this.submitted = false;
    this.reactiveForm_edit_approvisionnement.reset();
  }

  edit_approvisionnement(approvisionnement: any) {
    this.loading_edit_approvisionnement = true;
    console.log(approvisionnement.id_type_approvisionnement)
    this.api.taf_post("facturation_approvisionnement/edit", approvisionnement, (reponse: any) => {
      this.loading_edit_approvisionnement = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
        this.onReset_edit_approvisionnement()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_edit_approvisionnement = false;
    })
  }

  get_details_edit_approvisionnement_form() {
    this.loading_get_details_edit_approvisionnement_form = true;
    this.api.taf_post("facturation_approvisionnement/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_approvisionnement_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_approvisionnement_form = false;
    })
  }
}
