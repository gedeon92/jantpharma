
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
@Component({
  selector: 'app-add-approvisionnement',
  templateUrl: './add-approvisionnement.component.html',
  styleUrls: ['./add-approvisionnement.component.css']
})
export class AddApprovisionnementComponent {
  reactiveForm_add_approvisionnement !: FormGroup;
  submitted: boolean = false
  loading_add_approvisionnement: boolean = false
  form_details: any = {};
  list: any[] = [];
  loading_get_details_add_approvisionnement_form = false
  userConneceted: any;
  show_matiere_premiere: boolean = true;
  stats: any = {
    montant_total: 0,
    devise: {
      titre: "FCFA",
      symbole: "f"
    }
  }

  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }


  ngOnInit(): void {
    this.userConneceted = this.api.token.user_connected
    this.get_details_add_approvisionnement_form()
    this.init_form()
  }

  init_form() {
    this.reactiveForm_add_approvisionnement = this.formBuilder.group({
      // id_type_approvisionnement: ["", Validators.required],
      bon_de_livraison: [""],
      date_arrivee: [moment().format("YYYY-MM-DD"), Validators.required],
      id_fournisseur: ["", Validators.required],
      id_etat_approvisionnement: ["1", Validators.required],
      id_devise: ["1", Validators.required],
      les_details: this.formBuilder.array([this.createForm()])
    });
    this.reactiveForm_add_approvisionnement.valueChanges.subscribe((data: any) => {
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
  createForm(): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: ["", Validators.required],
      id_entrepot: ["", Validators.required],
      id_fournisseur: [""],
      quantite: ["", Validators.required],
      prix_unitaire: [""],
      prix_unitaire_devise: [""],
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  onAddForm() {
    (this.f.les_details as FormArray).push(this.createForm());
  }

  // Supprimer un formulaire de matière première du tableau
  onRemoveForm(index: number) {
    if (this.f.les_details.length > 1) {
      (this.f.les_details as FormArray).removeAt(index);
    } else {
      this.api.Swal_error('Il faut avoir au moins un article pour effectuer un approvisionnement.')
    }
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_approvisionnement.controls; }

  type_is_selected(mp: any) {
    this.list = this.list.filter((elt: any) => elt !== mp);
    console.log(this.list);
  }

  // validation du formulaire
  onSubmit_add_approvisionnement() {
    this.submitted = true;
    if (this.reactiveForm_add_approvisionnement.invalid) {
      return;
    }
    var approvisionnement = this.reactiveForm_add_approvisionnement.value;
    approvisionnement.id_entreprise = this.api.current_entreprise.id_entreprise
    console.log("approvisionnement", approvisionnement)
    this.add_approvisionnement(approvisionnement);
  }

  // vider le formulaire
  onReset_add_approvisionnement() {
    this.submitted = false;
    this.reactiveForm_add_approvisionnement.reset();
  }

  add_approvisionnement(approvisionnement: any) {
    this.loading_add_approvisionnement = true;
    console.log(approvisionnement.id_type_approvisionnement)
    this.api.taf_post("facturation_approvisionnement/add", approvisionnement, (reponse: any) => {
      this.loading_add_approvisionnement = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
        this.onReset_add_approvisionnement()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_approvisionnement = false;
    })
  }

  get_details_add_approvisionnement_form() {
    this.loading_get_details_add_approvisionnement_form = true;
    this.api.taf_post("facturation_approvisionnement/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table approvisionnement. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table approvisionnement a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_approvisionnement_form = false;
    }, (error: any) => {
      this.loading_get_details_add_approvisionnement_form = false;
    })
  }
}
