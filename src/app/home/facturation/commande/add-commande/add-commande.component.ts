
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { NgxPrintService, PrintOptions } from 'ngx-print';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-commande',
  templateUrl: './add-commande.component.html',
  styleUrls: ['./add-commande.component.scss']
})
export class AddCommandeComponent implements OnInit, OnChanges {
  @Output()
  cb_add_commande = new EventEmitter()
  reactiveForm_add_commande !: FormGroup;
  submitted: boolean = false
  loading_add_commande: boolean = false
  form_details: any = {}
  les_entrepots: any = [];
  loading_get_les_entrepots = false;
  loading_get_details_add_commande_form = false
  @Input()
  select_date: any
  userConneceted: any;
  @Input()
  id_etat_commande: string = "1"
  stats: any = {
    montant_total: 0
  }
  prix_achat = 0;
  un_client: any
  constructor(private formBuilder: FormBuilder, public api: ApiService, private printService: NgxPrintService, public activeModal: NgbActiveModal) { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("changes= ", changes)
    if (changes["select_date"]) {
      this.select_date = changes["select_date"].currentValue
      this.reactiveForm_add_commande?.patchValue({
        date_heure: moment(this.select_date).format("YYYY-MM-DD")
      })
    } else {

    }
  }

  ngOnInit(): void {
    console.log("select_date", this.select_date)
    this.userConneceted = this.api.token.user_connected;

    this.get_details_add_commande_form()
    this.init_form()
  }

  init_form() {
    this.reactiveForm_add_commande = this.formBuilder.group({
      id_client: ["", Validators.required],
      accompte: [""],
      id_mode_de_paiement: [""],
      id_etat_commande: [1, Validators.required],
      tva: [""],
      date_heure: [moment(this.select_date).format("YYYY-MM-DD"), Validators.required],
      les_details: this.formBuilder.array([this.createForm()]),
    });
    this.reactiveForm_add_commande.valueChanges.subscribe((data: any) => {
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

  createForm(): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: ["", Validators.required],
      id_entrepot: ["", Validators.required],
      quantite: [1, Validators.required],
      prix_ui: ["", Validators.pattern(/^\d+$/)],
    });
  }

  // Ajouter un nouveau formulaire de matière première au tableau
  onAddForm() {
    (this.f.les_details as FormArray).push(this.createForm());
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_commande.controls; }


  // Supprimer un formulaire de matière première du tableau
  onRemoveForm(index: number) {
    if (this.f.les_details.length > 1) {
      (this.f.les_details as FormArray).removeAt(index);
    } else {
      this.api.Swal_error('Il faut avoir au moins un article pour effectuer une commande.')
    }
  }

  // validation du formulaire
  onSubmit_add_commande() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.reactiveForm_add_commande.invalid) {
      this.api.Swal_error("Formulaire incomplet")
      return console.log('not valid form');
    } else if (this.stats.montant_total < this.f.accompte.value) {
      this.api.Swal_info("L'acompte est supérieur à la somme dûe");
      return;
    }
    var commande = this.reactiveForm_add_commande.value;
    commande.id_entreprise = this.api.current_entreprise.id_entreprise
    commande.les_details = commande.les_details.filter((one: any) => one.id_matiere_premiere != "" && one.id_matiere_premiere != null && +one.quantite > 0)
    if (commande.les_details.length == 0) {
      this.api.Swal_error("Formulaire incomplet")
      return console.log('not valid form');
    }
    commande.les_details = commande.les_details.map((one: any) => {
      one.id_client = commande.id_client
      one.date_heure = commande.date_heure
      one.id_etat_commande = commande.id_etat_commande
      return one
    })
    commande.id_compte = ""
    if (commande?.id_mode_de_paiement == "true") {
      commande.id_mode_de_paiement = ""
      commande.id_compte = this.un_client?.id_compte
    }
    console.log("commande = ", commande);
    this.add_commande(commande);
  }
  // vider le formulaire
  onReset_add_commande() {
    this.submitted = false;
    // this.reactiveForm_add_commande.reset();
    this.init_form()
    this.les_entrepots = [];
  }
  add_commande(commande: any) {
    // commande.id_etat_commande = 1;
    this.loading_add_commande = true;
    this.api.taf_post("facturation_commande/add3", commande, (reponse: any) => {
      this.loading_add_commande = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        this.onReset_add_commande()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close(reponse)
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_commande = false;
    })
  }

  get_details_add_commande_form(id_client?: number) {
    this.loading_get_details_add_commande_form = true;
    this.api.taf_post("facturation_commande/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        if (id_client) {
          setTimeout(() => {
            this.reactiveForm_add_commande.patchValue({
              id_client: id_client
            })
          }, 500);
        }
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_commande_form = false;
    }, (error: any) => {
      this.loading_get_details_add_commande_form = false;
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
    this.get_matiere_premiere_entrepots(one_detail_control);
  }
  after_add(event: any) {
    if (event.status) {
      this.get_details_add_commande_form(event.client.id_facturation_client)
    } else {

    }
  }
  // print
  async print_bordereau(sans_cadre: boolean, sans_prix: boolean) {
    // this.sans_cadre = sans_cadre || false
    // this.sans_prix = sans_prix || false
    // this.selected_commande = one_commande
    // console.log("selected_commande= ", this.selected_commande)
    setTimeout(() => {

      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'print-bordereau',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Facture"
      });
      this.printService.print(customPrintOptions);
    }, 700);
  }

  is_prix_achat_smaller(one_detail_control: any) {
    console.warn('hilal', this.form_details.les_facturation_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere).prix_achat)
    this.prix_achat = this.form_details.les_facturation_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere).prix_achat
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

  select_default_entrepot(id_entrepot: any) {
    console.log("dada", id_entrepot)

  }
  selected_client() {
    console.log("id_client", this.reactiveForm_add_commande.value.id_client)
    this.un_client = this.form_details.les_facturation_clients.find((un: any) => un.id_client == this.reactiveForm_add_commande.value.id_client)
    console.log("one", this.un_client)
  }
}
