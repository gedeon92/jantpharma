import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import moment from 'moment';

@Component({
  selector: 'app-verifier-caisse',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './verifier-caisse.component.html',
  styleUrl: './verifier-caisse.component.scss'
})
export class VerifierCaisseComponent {
  user_role: any
  user_data: any
  reactiveForm_edit_caisse_pv_caisse !: FormGroup;
  submitted: boolean = false
  loading_edit_caisse_pv_caisse: boolean = false
  @Input()
  caisse_pv_caisse_to_edit: any = {}
  form_details: any = {}
  modes_payments: any[] = [];
  loading_get_details_edit_caisse_pv_caisse_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    console.log("user_role", this.api.current_entreprise.id_privilege)
    this.user_data = this.api.token.token_decoded.taf_data;
    console.log("caisse_pv_caisse_to_edit", this.caisse_pv_caisse_to_edit)
    // this.get_details_edit_caisse_pv_caisse_form()
    this.update_form(this.caisse_pv_caisse_to_edit)
    this.details_modes_payments_items_2()
  }
  // mise à jour du formulaire
  update_form(caisse_pv_caisse_to_edit: any) {
    this.reactiveForm_edit_caisse_pv_caisse = this.formBuilder.group({
      solde_en_caisse_theorique: [caisse_pv_caisse_to_edit.solde_en_caisse_theorique],
      ecart: [caisse_pv_caisse_to_edit.ecart],
      commentaire: [caisse_pv_caisse_to_edit.commentaire],
    });
  }
  details_modes_payments_items(data: any) {
    const billets = data.filter((mode_paiement: any) => mode_paiement.id_type_espece == 1);
    const pieces = data.filter((mode_paiement: any) => mode_paiement.id_type_espece == 2);
    const electroniques = data.filter((mode_paiement: any) => mode_paiement.id_type_espece == 3);

    const billets_items = billets.map((billet: any) => ({ value: parseInt(billet.nom_espece), control_name: `billet_${billet.nom_espece}`, type_espece: 'Billets', nombre: this.caisse_pv_caisse_to_edit }));
    const pieces_items = pieces.map((piece: any) => ({ value: parseInt(piece.nom_espece), control_name: `piece_${piece.nom_espece}`, type_espece: 'Pièces' }));
    const electroniques_items = electroniques.map((piece: any) => ({ value: (piece.nom_espece), control_name: `payement_electronique_${piece.nom_espece}`, type_espece: 'Électroniques' }));

    this.modes_payments = [
      { type: 'Billets', items: billets_items },
      { type: 'Pièces', items: pieces_items },
      { type: 'Électroniques', items: electroniques_items },
    ];
    //console.log("les_modes_payments= ", this.modes_payments);
    this.create_payment_controls();

  }
  create_payment_controls() {
    const pv_caisse_group = this.reactiveForm_edit_caisse_pv_caisse.get('details_espece') as FormGroup;
    let details_espece = JSON.parse(this.caisse_pv_caisse_to_edit.details_espece)
    console.log("details_espece", details_espece)
    this.modes_payments.forEach(payment => {
      payment.items.forEach((item: any) => {
        const controlName = item.control_name;
        let nombre = details_espece[item.control_name].nombre
        // conception d'une ligne (1000 )
        pv_caisse_group.addControl(controlName, this.formBuilder.group({
          type_espece: [item.type_espece],
          value: [item.value],
          nombre: [nombre],
          total: [item.value * nombre]
        }));
      });
    });
    console.log("modes_payments", this.modes_payments)
  }


  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_caisse_pv_caisse.controls; }
  // validation du formulaire
  onSubmit_edit_caisse_pv_caisse() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_caisse_pv_caisse.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_caisse_pv_caisse.invalid) {
      return;
    }
    var caisse_pv_caisse = this.reactiveForm_edit_caisse_pv_caisse.value
    caisse_pv_caisse.ecart = +caisse_pv_caisse.solde_en_caisse_theorique - +this.caisse_pv_caisse_to_edit.total_en_caisse_reel
    if (+caisse_pv_caisse.ecart == 0) {
      caisse_pv_caisse.id_etat_pv_caisse = 3
    } else {
      caisse_pv_caisse.id_etat_pv_caisse = 2
    }
    caisse_pv_caisse.status = 1
    caisse_pv_caisse.id_verificateur = this.api.current_entreprise.id_utilisateur_entreprise
    caisse_pv_caisse.date_verification = moment().format('YYYY-MM-DD')
    console.log("caisse_pv_caisse",caisse_pv_caisse)
    this.edit_caisse_pv_caisse({
      condition: JSON.stringify({ id_pv_caisse: this.caisse_pv_caisse_to_edit.id_pv_caisse }),
      data: JSON.stringify(caisse_pv_caisse)
    })
  }
  changer_ecart(valeur: any) {
    let ecart = +valeur - +this.caisse_pv_caisse_to_edit.total_en_caisse_reel
    // console.log("ecart", ecart)
    this.reactiveForm_edit_caisse_pv_caisse.value.ecart = ecart
    if (+this.reactiveForm_edit_caisse_pv_caisse.value.ecart == 0) {
      this.caisse_pv_caisse_to_edit.id_etat_pv_caisse = 3
    } else {
      this.caisse_pv_caisse_to_edit.id_etat_pv_caisse = 2
    }
  }
  // vider le formulaire
  onReset_edit_caisse_pv_caisse() {
    this.submitted = false;
    this.reactiveForm_edit_caisse_pv_caisse.reset();
  }
  edit_caisse_pv_caisse(caisse_pv_caisse: any) {
    this.loading_edit_caisse_pv_caisse = true;
    this.api.taf_post("caisse_pv_caisse/edit", caisse_pv_caisse, (reponse: any) => {
      if (reponse.status) {
        this.activeModal.close({
          status: true,
          new_data: JSON.parse(caisse_pv_caisse.data)
        })
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
        this.onReset_edit_caisse_pv_caisse()
        this.api.Swal_success("Opération effectuée avec succés ")
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_edit_caisse_pv_caisse = false;
    }, (error: any) => {
      this.loading_edit_caisse_pv_caisse = false;
    })
  }
  get_details_edit_caisse_pv_caisse_form() {
    this.loading_get_details_edit_caisse_pv_caisse_form = true;
    this.api.taf_post("caisse_pv_caisse/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        this.details_modes_payments_items_2();
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_caisse_pv_caisse_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_caisse_pv_caisse_form = false;
    })
  }
  calculer_total_par_ligne() {

  }

  calculer_sous_total_par_type_espece() {
    let details_espece = this.reactiveForm_edit_caisse_pv_caisse.get('details_espece')?.getRawValue();
    // Initialisez les sous-totaux pour les billets et les pièces
    let sous_total_billet = 0;
    let sous_total_piece = 0;
    let sous_total_electronique = 0;
    let total_en_caisse_reel = 0;
    let total = 0;
    // Parcourez l'objet details_espece pour calculer les sous-totaux
    for (const key in details_espece) {
      if (details_espece.hasOwnProperty(key)) {
        const element = details_espece[key];
        if (isNaN(element.value)) {
          element.value = 1;
        }
        const total = element.value * element.nombre;
        if (element.type_espece === 'Billets') {
          sous_total_billet += total;
        } else if (element.type_espece === 'Pièces') {
          sous_total_piece += total;
        } else if (element.type_espece === 'Électroniques') {
          sous_total_electronique += total;
        }
      }
    }
    total_en_caisse_reel = sous_total_billet + sous_total_piece;
    total = total_en_caisse_reel + sous_total_electronique;
    // Retournez un objet contenant les sous-totaux pour les billets et les pièces
    this.reactiveForm_edit_caisse_pv_caisse.get('sous_total_billet')?.setValue(sous_total_billet);
    this.reactiveForm_edit_caisse_pv_caisse.get('sous_total_piece')?.setValue(sous_total_piece);
    this.reactiveForm_edit_caisse_pv_caisse.get('sous_total_electronique')?.setValue(sous_total_electronique);
    //total en caisse reel
    this.reactiveForm_edit_caisse_pv_caisse.get('total_en_caisse_reel')?.setValue(sous_total_billet + sous_total_piece);
    this.reactiveForm_edit_caisse_pv_caisse.get('total')?.setValue(sous_total_billet + sous_total_piece + sous_total_electronique);
    return {
      sous_total_billet,
      sous_total_piece,
      sous_total_electronique,
      total_en_caisse_reel,
      total
    };
  }
  details_modes_payments_items_2() {
    this.modes_payments = [];

    const details_espece_pv_caisse = this.caisse_pv_caisse_to_edit

    if (details_espece_pv_caisse) {
      const numero_pv_caisse = details_espece_pv_caisse.id_pv_caisse;
      const details = JSON.parse(details_espece_pv_caisse.details_espece);
      const billets: any[] = [];
      const pieces: any[] = [];
      const electroniques: any[] = [];

      Object.keys(details).forEach(key => {
        const item = details[key];

        if (item.type_espece === 'Billets') {
          billets.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        } else if (item.type_espece === 'Pièces') {
          pieces.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        } else if (item.type_espece === 'Électroniques') {
          electroniques.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        }
      });

      if (billets.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Billets', items: billets });
      }
      if (pieces.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Pièces', items: pieces });
      }
      if (electroniques.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Électroniques', items: electroniques });
      }
    }
  }
}
