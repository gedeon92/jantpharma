import { Component, input, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormsModule, FormControl } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { InputNumber, InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'app-add-pv-caisse',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule, InputNumberModule],
  templateUrl: './add-pv-caisse.component.html',
  styleUrl: './add-pv-caisse.component.scss'
})
export class AddPvCaisseComponent {
  reactiveForm_add_caisse_pv_caisse !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_pv_caisse: boolean = false
  form_details: any = {}
  espece_theorique: any
  loading_get_details_add_caisse_reactiveForm_add_caisse_pv_caisse = false
  modes_payments: any[] = [];
  mp: any[] = [];
  @Input()
  les_modes_de_paiements: any[] = [];
  @Input()
  one_pv: any;
  @Input()
  depense:any;
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    // console.log("date",moment().format('YYYY-MM-DD'))
    // this.get_details_add_caisse_reactiveForm_add_caisse_pv_caisse()
    this.init_form()
    this.details_modes_payments_items(this.les_modes_de_paiements)
  }
  init_form() {
    this.reactiveForm_add_caisse_pv_caisse = this.formBuilder.group({
      id_etat_pv_caisse: [1],
      date_heure: [moment().format('YYYY-MM-DD'), Validators.required], sous_total_billet: [0],
      date_de_cloture: [moment().format('YYYY-MM-DD'), Validators.required],
      sous_total_piece: [0],
      sous_total_electronique: [0],
      total_en_caisse_reel: [0],
      solde_en_caisse_theorique: [0],
      depense: [0],
      status: [0],
      ecart: [0],
      commentaire: [""],
      total: [0],
      valider: [0],
      details_espece: this.formBuilder.group({
      }),
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_pv_caisse.controls; }
  // validation du formulaire
  onSubmit_add_caisse_pv_caisse() {
    this.submitted = true;

    this.calculer_sous_total_par_type_espece();
    this.calculer_total_par_ligne();
    console.log("le formulaire= ", this.reactiveForm_add_caisse_pv_caisse.value);

    if (this.reactiveForm_add_caisse_pv_caisse.invalid) {
      this.api.Swal_error('Formulaire incomplet');
      return
    }
    var caisse_pv_caisse = this.reactiveForm_add_caisse_pv_caisse.value
    caisse_pv_caisse.cloturer = 1
    console.log("caisse_pv_caisse", caisse_pv_caisse)
    this.edit_caisse_pv_caisse_2({
      condition: JSON.stringify({ id_caisse_pv_caisse_2: this.one_pv.id_caisse_pv_caisse_2 }),
      data: JSON.stringify(caisse_pv_caisse)
    })
  }
  // vider le formulaire
  onReset_add_caisse_pv_caisse() {
    this.submitted = false;
    this.reactiveForm_add_caisse_pv_caisse.reset();
  }
  edit_caisse_pv_caisse_2(caisse_pv_caisse: any) {
    this.loading_add_caisse_pv_caisse = true;
    this.api.taf_post("caisse_pv_caisse_2/edit", caisse_pv_caisse, (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
        this.onReset_add_caisse_pv_caisse()
        this.api.Swal_success("Operation effectuée avec succés")
        this.activeModal.close({
          status: true,
          utilisateur: reponse.data
        })
      } else {
        console.log("L\'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_add_caisse_pv_caisse = false;
    }, (error: any) => {
      this.loading_add_caisse_pv_caisse = false;
    })
  }
  get_details_add_caisse_reactiveForm_add_caisse_pv_caisse() {
    this.loading_get_details_add_caisse_reactiveForm_add_caisse_pv_caisse = true;
    this.api.taf_post("caisse_pv_caisse/get_form_details", {
      "id_entreprise":
        this.api.current_entreprise.id_entreprise
    }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        this.les_modes_de_paiements = this.form_details.les_caisse_especes.reduce((res: any[], actu: any) => {
          let type_existe = res.find((one: any) => one.id_type_espece == actu.id_type_espece)
          if (type_existe) {
            type_existe.les_items.push(actu)
          } else {
            res.push({
              id_type_espece: actu.id_type_espece,
              les_items: [actu]
            })
          }
          return res
        }, [])
        console.log("les_modes_de_paiements", this.les_modes_de_paiements)
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_reactiveForm_add_caisse_pv_caisse = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_reactiveForm_add_caisse_pv_caisse = false;
    })
  }
  details_modes_payments_items(data: any) {
    const especes = data.filter((mode_paiement: any) => +mode_paiement.id_mode_de_paiement === 1);
    especes.billets = this.api.billetsData;
    especes.pieces = this.api.piecesData;
    // console.log("especes",especes)
    this.espece_theorique = especes[0]?.somme_theorique + +this.one_pv.fond_de_caisse
    this.espece_theorique-=this.calculer_sous_total_par_type_espece().depense;
    // Filtrer les paiements électroniques (id_mode_de_paiement !== 1)
    const electroniques = data.filter((mode_paiement: any) => +mode_paiement.id_mode_de_paiement !== 1);

    // Mapper les billets
    const billets_items = especes.billets.map((billet: any) => ({
      value: parseInt(billet.value),
      control_name: `billet_${billet.value}`,
      type_espece: 'Billets',
      somme_theorique: 0
    }));

    // Mapper les pièces
    const pieces_items = especes.pieces.map((piece: any) => ({
      value: parseInt(piece.value),
      control_name: `piece_${piece.value}`,
      type_espece: 'Pièces',
      somme_theorique: 0
    }));

    // Mapper les paiements électroniques
    const electroniques_items = electroniques.map((item: any) => ({
      value: item.libelle,
      control_name: `payement_electronique_${item.libelle}`,
      type_espece: 'Électroniques',
      somme_theorique: item.somme_theorique
    }));

    // Organiser les données modes_payments
    this.modes_payments = [
      { type: 'Billets', items: billets_items },
      { type: 'Pièces', items: pieces_items },
      { type: 'Électroniques', items: electroniques_items },
    ];

    // Debugging dans la console
    console.log("modes_payments = ", this.modes_payments);

    // Créer les contrôles de paiement
    this.create_payment_controls();
  }


  create_payment_controls() {
    const pv_caisse_group = this.reactiveForm_add_caisse_pv_caisse.get('details_espece') as FormGroup;
    this.modes_payments.forEach(payment => {
      payment.items.forEach((item: any) => {
        const controlName = item.control_name;
        pv_caisse_group.addControl(controlName, this.formBuilder.group({
          type_espece: [item.type_espece],
          value: [item.value],
          nombre: [item.somme_theorique],
          total: ['']
        }));
      });
    });
    // const pv_caisse_group = this.reactiveForm_add_caisse_pv_caisse.get('details_espece') as FormGroup;
    // this.modes_payments.forEach(payment => {
    //   payment.items.forEach((one_espece: any) => {
    //     pv_caisse_group.addControl(`${one_espece.type_espece}_${one_espece.nom_espece}`, this.formBuilder.group({
    //       type_espece: [one_espece.nom_espece],
    //       value: [one_espece.value],
    //       nombre: [''],
    //       total: ['']
    //     }));
    //   });
    //   // payment.items.forEach((item: any) => {
    //   //   const controlName = item.control_name;
    //   //   pv_caisse_group.addControl(controlName, new FormControl('', Validators.required));
    //   // });
    // });
    this.mp = this.modes_payments
    console.log("pv_caisse_group= ", pv_caisse_group)
    this.reactiveForm_add_caisse_pv_caisse.updateValueAndValidity()
  }

  calculer_total_par_ligne() {
    let details_espece = this.reactiveForm_add_caisse_pv_caisse.get('details_espece')?.getRawValue();
    for (const key in details_espece) {
      if (details_espece.hasOwnProperty(key)) {
        const element = details_espece[key];
        if (element.nombre !== "") {
          element.total = element.value * element.nombre;
        } else {
          element.total = element.nombre;
        }
      }
      this.reactiveForm_add_caisse_pv_caisse.get('details_espece')?.setValue(details_espece);
    }
  }

  calculer_sous_total_par_type_espece() {
    // console.log("reactiveForm_add_caisse_pv_caisse", this.reactiveForm_add_caisse_pv_caisse.value)
    let details_espece = this.reactiveForm_add_caisse_pv_caisse.get('details_espece')?.getRawValue();
    // Initialisez les sous-totaux pour les billets et les pièces
    let sous_total_billet = 0;
    let sous_total_piece = 0;
    let sous_total_electronique = 0;
    let total_en_caisse_reel = 0;
    let total = 0;
    let depense = this.depense;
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
    this.reactiveForm_add_caisse_pv_caisse.get('sous_total_billet')?.setValue(sous_total_billet);
    this.reactiveForm_add_caisse_pv_caisse.get('sous_total_piece')?.setValue(sous_total_piece);
    this.reactiveForm_add_caisse_pv_caisse.get('sous_total_electronique')?.setValue(sous_total_electronique);
    //total en caisse reel
    this.reactiveForm_add_caisse_pv_caisse.get('total_en_caisse_reel')?.setValue((sous_total_billet + sous_total_piece));
    this.reactiveForm_add_caisse_pv_caisse.get('depense')?.setValue(depense);
    this.reactiveForm_add_caisse_pv_caisse.get('total')?.setValue((sous_total_billet + sous_total_piece + sous_total_electronique));
    return {
      sous_total_billet,
      sous_total_piece,
      sous_total_electronique,
      total_en_caisse_reel,
      total,
      depense
    };
  }
  calculateTotal(value: number, count: number): number {
    return value * (count || 0);
  }

  calculateSubtotal(items: any[]): number {
    return items.reduce((total, item) => {
      const count = this.reactiveForm_add_caisse_pv_caisse.get('details_espece')?.get(item.control_name)?.get('nombre')?.value || 0;
      return total + item.value * count;
    }, 0);
  }

}
