
import { Component, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray, ReactiveFormsModule, FormsModule } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { NgxPrintService, PrintOptions } from 'ngx-print';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SioService } from '../../../../service/sio/sio.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { CommonModule } from '@angular/common';
import { AddClientComponent } from '../../client/add-client/add-client.component';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule,FormsModule,AddClientComponent],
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
  loading_get_details_add_commande_form = false
  // les_articles:any=[];
  ticket_data: any = {
    les_articles: [],
    total_montant: 0
  }
  @Input()
  select_date: any
  userConneceted: any;
  @Input()
  id_etat_commande: string = "1"
  stats: any = {
    montant_total: 0,
    accompte: 0
  }
  prix_achat = 0;
  un_client: any
  scannedCode = "";
  chekbox_value = "anonyme";

  displayedItems: any[] = [];
  searchQuery: string = '';
  currentIndex: number = 0;
  pageSize: number = 100;
  isSearching: boolean = false;

  constructor(private formBuilder: FormBuilder, public api: LaboratoireService,public api1:ApiService, private printService: NgxPrintService, public activeModal: NgbActiveModal, private sio: SioService) { }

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

    this.updateDisplayedItems();
  }

  init_form() {
    this.reactiveForm_add_commande = this.formBuilder.group({
      id_client: [""],
      id_mode_de_paiement: ["1"],
      id_etat_commande: [4, Validators.required],
      tva: [""],
      reduction: [""],
      date_heure: [moment(this.select_date).format("YYYY-MM-DD"), Validators.required],
      les_details: this.formBuilder.array([]),
      // les_details: this.formBuilder.array([this.createForm()]),
    });
    this.reactiveForm_add_commande.valueChanges.subscribe((data: any) => {
      console.log("data = ", data)
      if (data.tva) {
        let montant_hors_taxe: any = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
        this.stats.montant_total = +montant_hors_taxe + (+montant_hors_taxe * 0.18)
      } else {
        this.stats.montant_total = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
      }
      if (data.reduction) {
        let montant_hors_taxe: any = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
        this.stats.montant_total = +montant_hors_taxe - (+montant_hors_taxe * 0.10)
      } else {
        this.stats.montant_total = data.les_details.reduce((res: number, actu: any) => {
          res += actu.prix_ui * actu.quantite
          return res
        }, 0)
      }
      if (this.f.id_client.value) {
        let client = this.form_details.les_facturation_clients.filter((one: any) => one.id_client == this.f.id_client.value)[0];
        if (client.id_assurance) {
          this.stats.montant_total -= Math.floor(this.stats.montant_total * (client.taux_couverture / 100) || 0);
          this.stats.accompte = this.stats.montant_total
        } else {
          this.stats.accompte = 0;
        }
      } else {
        this.stats.accompte = this.stats.montant_total
      }
      // remplire l'accompte par defaut
      // this.stats.accompte = this.stats.montant_total
    })
  }

  createForm(): FormGroup {
    return this.formBuilder.group({
      id_detail_approvisionnement: ["", Validators.required],
      quantite: [1, Validators.required],
      prix_ui: ["", Validators.pattern(/^\d+$/)],
      id_approvisionnement: [""],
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
      this.api.Swal_error('Il faut avoir au moins un produit pour effectuer une commande.')
    }
  }

  // validation du formulaire
  onSubmit_add_commande() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.reactiveForm_add_commande.invalid) {
      this.api.Swal_error("Formulaire incomplet")
      return console.log('not valid form');
    }
    // else if (this.stats.montant_total < this.stats.accompte.value) {
    //   this.api.Swal_info("L'acompte est supérieur à la somme dûe");
    //   return;
    // }
    var commande = this.reactiveForm_add_commande.value;
    commande.accompte = this.stats.accompte
    commande.id_entreprise = this.api.current_entreprise.id_entreprise
    commande.les_details = commande.les_details.filter((one: any) => one.id_detail_approvisionnement != "" && one.id_detail_approvisionnement != null && +one.quantite > 0)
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
  }
  add_commande(commande: any) {
    // commande.id_etat_commande = 1;
    this.loading_add_commande = true;
    this.api.taf_post("facturation_commande/add3", commande, (reponse: any) => {
      this.loading_add_commande = false;
      if (reponse.status) {
        this.print_ticket();
        this.sio.emit("message", { type: "after_add_commande", token: this.api.token.token_key })
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        this.onReset_add_commande()
        this.api.Swal_success("Opération éffectuée avec succés")
        // this.activeModal.close(reponse)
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
        this.displayedItems = reponse.data.les_facturation_produit_fini.slice(0, 500);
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
    if (one_detail_control.value.id_detail_approvisionnement) {
      let dernier_prix = this.form_details.les_facturation_produit_fini.find((one: any) => one.id_detail_approvisionnement == one_detail_control.value.id_detail_approvisionnement);
      console.log("dernier_prix", dernier_prix);
      if (dernier_prix) {
        one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut, id_approvisionnement: dernier_prix.id_approvisionnement });
      }
      console.log("one_detail_control", one_detail_control);
    }
  }
  after_add(event: any) {
    if (event.status) {
      event.client.id_client = event.client.id_facturation_client;
      this.form_details.les_facturation_clients.push(event.client)
      this.reactiveForm_add_commande.patchValue({
        id_client: event.client.id_client
      })
      // this.get_details_add_commande_form(event.client.id_facturation_client)
    } else {

    }
  }
  // print
  async print_ticket() {
    // this.sans_cadre = sans_cadre || false
    // this.sans_prix = sans_prix || false
    // this.selected_commande = one_commande
    // console.log("selected_commande= ", this.selected_commande)
    this.ticket_data.les_articles = this.reactiveForm_add_commande.value.les_details.map((one_detail: any) => {
      let current_data = this.form_details.les_facturation_produit_fini.filter((detail: any) => detail.id_detail_approvisionnement == one_detail.id_detail_approvisionnement)[0];
      if (one_detail?.quantite && one_detail?.prix_ui) {
        this.ticket_data.total_montant += +one_detail?.quantite * +one_detail?.prix_ui;
      }
      return {
        libelle: current_data?.libelle,
        quantite: one_detail?.quantite,
        prix_ui: one_detail?.prix_ui
      }
    });
    setTimeout(() => {
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'print-ticket',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Facture"
      });
      this.printService.print(customPrintOptions);
    }, 700);
  }

  is_prix_achat_smaller(one_detail_control: any) {
    console.warn('hilal', this.form_details.les_facturation_produit_fini.find((one: any) => one.id_detail_approvisionnement == one_detail_control.value.id_detail_approvisionnement).prix_achat)
    this.prix_achat = this.form_details.les_facturation_produit_fini.find((one: any) => one.id_detail_approvisionnement == one_detail_control.value.id_detail_approvisionnement).prix_achat
  }
  selected_client() {
    console.log("id_client", this.reactiveForm_add_commande.value.id_client)
    this.un_client = this.form_details.les_facturation_clients.find((un: any) => un.id_client == this.reactiveForm_add_commande.value.id_client)
    console.log("one", this.un_client)
  }

  // code bar
  @HostListener('document:keypress', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const char = event.key;
    if (char === 'Enter') {
      // console.log('Code scanné complet :', this.scannedCode);
      this.onBarcodeScanned(this.scannedCode);
      this.scannedCode = '';
    } else {
      this.scannedCode += char;
    }
  }

  onBarcodeScanned(code: string) {
    console.log('Code reçu :', code);
    let one = this.form_details.les_facturation_produit_fini.find((one: any) => one.code_bar == code)
    if (one) {
      this.on_change2(this.createFormScanner(code));
    } else {
      this.api.Swal_error("Cet article n'existe pas")
    }
  }

  createFormScanner(code: any): FormGroup {
    return this.formBuilder.group({
      code_bar: [code, Validators.required],
      id_detail_approvisionnement: ["", Validators.required],
      quantite: [1, Validators.required],
      prix_ui: ["", Validators.pattern(/^\d+$/)],
      id_approvisionnement: [""],
    });
  }

  on_change2(one_detail_control: any) {
    if (one_detail_control.value.code_bar) {
      let dernier_prix = this.form_details.les_facturation_produit_fini.find((one: any) => one.code_bar == one_detail_control.value.code_bar);
      if (dernier_prix) {
        one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut, id_approvisionnement: dernier_prix.id_approvisionnement, id_detail_approvisionnement: dernier_prix.id_detail_approvisionnement });
      }
    }
    let is_added = this.f.les_details.value.findIndex((one: any) => one.id_detail_approvisionnement == one_detail_control.value.id_detail_approvisionnement);
    if (is_added !== -1) {
      const detailFormGroup = (this.reactiveForm_add_commande.get('les_details') as FormArray).at(is_added) as FormGroup;
      const currentQuantite = detailFormGroup.get('quantite')?.value || 0;
      detailFormGroup.patchValue({
        quantite: currentQuantite + 1
      });
    } else {
      // if (this.f.les_details.value.length==1) {
      //   const detailFormGroup = (this.reactiveForm_add_commande.get('les_details') as FormArray).at(0) as FormGroup;
      //   // detailFormGroup.patchValue({ prix_ui: one_detail_control.prix_defaut, id_approvisionnement: one_detail_control.id_approvisionnement, id_detail_approvisionnement: one_detail_control.id_detail_approvisionnement });
      //   detailFormGroup.patchValue({ prix_ui: 2345, id_approvisionnement: 160, id_detail_approvisionnement: 1451 });
      // }else{
      //   (this.f.les_details as FormArray).push(one_detail_control);
      // }
      (this.f.les_details as FormArray).push(one_detail_control);
    }
  }


  updateDisplayedItems() {
    const start = this.currentIndex * this.pageSize;
    const end = start + this.pageSize;
    this.displayedItems = this.form_details.les_facturation_produit_fini.slice(start, end);
  }

  onSearch(query: any) {
    this.searchQuery = query.term.toLowerCase();
    this.currentIndex = 0; // Réinitialise la recherche
    this.isSearching = true;
    this.paginateSearch();
  }

  paginateSearch() {
    if (this.searchQuery == '') {
      this.displayedItems = this.form_details.les_facturation_produit_fini.slice(0, 500);
    } else {
      const filteredItems = this.form_details.les_facturation_produit_fini.filter((item: any) => {
        return item.libelle.toLowerCase().includes(this.searchQuery);
      });

      if (filteredItems.length === 0) {
        this.displayedItems = [];
        this.isSearching = false;
      } else {
        const start = this.currentIndex * this.pageSize;
        const end = start + this.pageSize;
        this.displayedItems = filteredItems.slice(start, end);

        if (this.displayedItems.length === 0 && this.currentIndex < filteredItems.length / this.pageSize) {
          this.currentIndex++;
          this.paginateSearch();
        } else if (this.displayedItems.length === 0) {
          // Non trouvé après avoir parcouru tous les éléments
          this.isSearching = false;
        }
      }
    }
  }

  onClearSearch() {
    this.searchQuery = '';
    this.currentIndex = 0;
    this.isSearching = false;
    this.updateDisplayedItems();
  }
}
