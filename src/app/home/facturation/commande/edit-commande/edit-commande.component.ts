import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-edit-commande',
  templateUrl: './edit-commande.component.html',
  styleUrls: ['./edit-commande.component.scss'],
})
export class EditCommandeComponent implements OnInit {
  reactiveForm_edit_commande!: FormGroup;
  submitted: boolean = false;
  loading_edit_commande: boolean = false;
  les_entrepots: any = [];
  @Input()
  commande_to_edit: any = {};
  form_details: any = {};
  loading_get_details_add_commande_form = false;
  loading_get_les_entrepots = false;
  les_types_de_paiement: any[] = [
    {
      id: 'Especes',
      libelle: 'Especes',
    },
    {
      id: 'Cheque',
      libelle: 'Cheque',
    },
    {
      id: 'Carte bancaire',
      libelle: 'Carte bancaire',
    },
    {
      id: 'Wave',
      libelle: 'Wave',
    },
    {
      id: 'Orande Money',
      libelle: 'Orange Money',
    },
    {
      id: 'Free Money',
      libelle: 'Free Money',
    },
  ];
  stats: any = {
    montant_total: 0,
  };
  constructor(
    private formBuilder: FormBuilder,
    public api: ApiService,
    public activeModal: NgbActiveModal
  ) { }
  ngOnInit(): void {
    this.get_details_add_commande_form();
    this.update_form();
    console.log('commande_to_edit---------', this.commande_to_edit);
    this.get_entrepots();
  }
  // mise à jour du formulaire
  update_form() {
    this.reactiveForm_edit_commande = this.formBuilder.group({
      id_client: [this.commande_to_edit.id_client, Validators.required],
      tva: [this.commande_to_edit.tva],
      // accompte: [this.commande_to_edit.accompte],
      id_etat_commande: [
        this.commande_to_edit.id_etat_commande,
        Validators.required,
      ],
      date_heure: [
        moment(this.commande_to_edit.date_heure).format('YYYY-MM-DD'),
        Validators.required,
      ],
      les_details: this.formBuilder.array(
        this.commande_to_edit.les_details.map((one: any) => {
          return this.createForm(one);
        })
      ),
    });
    if (this.commande_to_edit.tva) {
      let montant_hors_taxe: any = this.commande_to_edit.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_ui * actu.quantite
        return res
      }, 0)
      this.stats.montant_total = +montant_hors_taxe + (+montant_hors_taxe * 0.18)
    } else[
      this.stats.montant_total = this.commande_to_edit.les_details.reduce((res: number, actu: any) => {
        res += actu.prix_ui * actu.quantite
        return res
      }, 0)
    ]
    this.reactiveForm_edit_commande.valueChanges.subscribe((data: any) => {
      console.log("data = ", data)
      if (data.tva) {
        let montant_hors_taxe: any = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
        this.stats.montant_total = +montant_hors_taxe + (+montant_hors_taxe * 0.18)
      } else[
        this.stats.montant_total = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
      ]
    })
  }

  // Fonction pour créer un nouveau formulaire de matière premiere
  createForm(detail?: any): FormGroup {
    // this.get_matiere_premiere_entrepots(detail)
    return this.formBuilder.group({
      id_matiere_premiere: [detail?.id_matiere_premiere || '', Validators.required],
      id_entrepot: [detail?.id_entrepot, Validators.required],
      quantite: [detail?.quantite || '1'],
      prix_ui: [detail?.prix_ui || ''],
      created_at: [detail?.created_at || this.api.format_current_date().jma3_hour],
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
      this.api.Swal_error('Il faut avoir au moins un article pour effectuer une commande.')
    }
  }

  // acces facile au champs de votre formulaire
  get f(): any {
    return this.reactiveForm_edit_commande.controls;
  }
  // validation du formulaire
  onSubmit_edit_commande() {
    this.submitted = true;
    console.log("hilal", this.reactiveForm_edit_commande.value);
    // stop here if form is invalid
    if (this.reactiveForm_edit_commande.invalid) {
      return;
    }
    var commande = this.reactiveForm_edit_commande.value;
    console.log('commande', commande);
    this.edit_commande({
      condition: { id_commande: this.commande_to_edit.id_commande },
      data: commande,
    });
  }
  // vider le formulaire
  onReset_edit_commande() {
    this.submitted = false;
    this.reactiveForm_edit_commande.reset();
  }
  edit_commande(commande: any) {
    this.loading_edit_commande = true;
    this.api.taf_post(
      'facturation_commande/edit',
      commande,
      (reponse: any) => {
        if (reponse.status) {
          this.activeModal.close(reponse);
          console.log(
            'Opération effectuée avec succés sur la table commande. Réponse= ',
            reponse
          );
          this.onReset_edit_commande();
          this.api.Swal_success('Opération effectuée avec succés');
        } else {
          console.log(
            "L'opération sur la table commande a échoué. Réponse= ",
            reponse
          );
          alert("L'opération a echoué");
        }
        this.loading_edit_commande = false;
      },
      (error: any) => {
        this.loading_edit_commande = false;
      }
    );
  }
  get_details_add_commande_form(id_client?: number) {
    this.loading_get_details_add_commande_form = true;
    this.api.taf_post(
      'facturation_commande/get_form_details',
      { id_entreprise: this.api.current_entreprise.id_entreprise },
      (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data;
          if (id_client) {
            this.reactiveForm_edit_commande.patchValue({
              id_client: id_client,
            });
          }
          console.log(
            'Opération effectuée avec succés sur la table commande. Réponse= ',
            reponse
          );
        } else {
          console.log(
            "L'opération sur la table commande a échoué. Réponse= ",
            reponse
          );
          alert("L'opération a echoué");
        }
        this.loading_get_details_add_commande_form = false;
      },
      (error: any) => {
        this.loading_get_details_add_commande_form = false;
      }
    );
  }
  on_change(one_detail_control: any) {
    if (one_detail_control.value.id_matiere_premiere) {
      let dernier_prix = this.form_details.les_facturation_produit_fini.find(
        (one: any) =>
          one.id_matiere_premiere ==
          one_detail_control.value.id_matiere_premiere
      );
      console.log('dernier_prix', dernier_prix);
      if (dernier_prix) {
        one_detail_control.patchValue({
          prix_ui: dernier_prix.prix || dernier_prix.prix_defaut,
        });
      }
      console.log('one_detail_control', one_detail_control);
      this.get_matiere_premiere_entrepots(one_detail_control);
    }
  }
  after_add(event: any) {
    if (event.status) {
      this.get_details_add_commande_form(event.client.id_facturation_client);
    } else {
    }
  }

  get_matiere_premiere_entrepots(one_detail_control: any) {
    // one_detail_control.value.id_entrepot=null;
    this.loading_get_les_entrepots = true
    if (one_detail_control.value.id_matiere_premiere) {
      // alert(id_matiere_premiere)
      this.api.taf_post("facturation_matiere_premiere/get_entrepots", { id_entreprise: this.api.current_entreprise.id_entreprise, id_matiere_premiere: one_detail_control.value.id_matiere_premiere }, (reponse: any) => {
        if (reponse.status) {
          this.les_entrepots = reponse.data
          let id_entrepot_defaut = this.les_entrepots[0].id_entrepot
          one_detail_control.patchValue({ id_entrepot: id_entrepot_defaut });
          console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_les_entrepots = false;
      }, (error: any) => {
        this.loading_get_les_entrepots = false;
      })
    }
  }

  get_entrepots() {
    // one_detail_control.value.id_entrepot=null;
    this.loading_get_les_entrepots = true
    // alert(id_matiere_premiere)
    this.api.taf_post("facturation_entrepot/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_entrepots = reponse.data
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_les_entrepots = false;
    }, (error: any) => {
      this.loading_get_les_entrepots = false;
    })
  }
}
