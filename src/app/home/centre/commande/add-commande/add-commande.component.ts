
import { Component, EventEmitter, HostListener, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { NgxPrintService, PrintOptions } from 'ngx-print';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SioService } from '../../../../service/sio/sio.service';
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
  displayedServiceItems: any[] = [];
  searchQuery: string = '';
  currentIndex: number = 0;
  pageSize: number = 100;
  isSearching: boolean = false;

  constructor(private formBuilder: FormBuilder, public api: ApiService, private printService: NgxPrintService, public activeModal: NgbActiveModal, private sio: SioService) { }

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
      id_etat_commande: [2, Validators.required],
      tva: [""],
      reduction: [""],
      date_heure: [moment(this.select_date).format("YYYY-MM-DD"), Validators.required],
      id_type_matiere_premiere: ["", Validators.required],
      les_details: this.formBuilder.array([]),
      // les_details: this.formBuilder.array([this.createForm()]),
    });
    this.reactiveForm_add_commande.valueChanges.subscribe(() => {
      let data=this.reactiveForm_add_commande.getRawValue();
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
      this.stats.accompte = this.stats.montant_total
    })
  }

  createForm(): FormGroup {
    return this.formBuilder.group({
      id_matiere_premiere: ["", Validators.required],
      quantite: [1, Validators.required],
      prix_ui: [{value:"",disabled:true}, Validators.pattern(/^\d+$/)],
      // id_approvisionnement: [""],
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
    console.warn("log log",this.reactiveForm_add_commande.getRawValue())
    if (this.reactiveForm_add_commande.invalid) {
      this.api.Swal_error("Formulaire incomplet")
      return console.log('not valid form');
    }
    var commande = this.reactiveForm_add_commande.getRawValue();
    commande.accompte = this.stats.accompte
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
    this.api.taf_post("centre_commande/add3", commande, (reponse: any) => {
      this.loading_add_commande = false;
      if (reponse.status) {
        this.sio.emit("message", { type: "after_add_commande", token: this.api.token.token_key })
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        this.onReset_add_commande()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({status:true})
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
    this.api.taf_post("centre_commande/get_form_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        // this.displayedItems = reponse.data.les_centre_produit_fini;
        this.displayedItems = reponse.data.les_centre_produit_fini.reduce((cumul:any,actu:any)=>{
          let is_index=cumul.findIndex((one:any)=>(one.id_matiere_premiere==actu.id_matiere_premiere && actu.id_type_matiere_premiere==1));
          if (is_index!==-1) {
            cumul[is_index].total_achat+= +actu.total_achat;
            cumul[is_index].total_vente+= +actu.total_vente;
            cumul[is_index].quantite_inventaire+= +actu.quantite_inventaire;
          }else{
            let copy=Object.assign({},actu);
            copy.total_achat= +copy.total_achat;
            copy.total_vente= +copy.total_vente;
            copy.quantite_inventaire= +copy.quantite_inventaire;
            cumul.push(copy);
          }
          return cumul
        },[]);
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
      let dernier_prix = this.form_details.les_centre_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere);
      console.log("dernier_prix", dernier_prix);
      if (dernier_prix) {
        // one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut, id_approvisionnement: dernier_prix.id_approvisionnement });
        one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut });
      }

      if (this.reactiveForm_add_commande.value.id_type_matiere_premiere==1) {
        let stock_dispo_object=this.displayedServiceItems.find((one:any)=>one.id_matiere_premiere==one_detail_control.value.id_matiere_premiere)
        let stock_dispo=(+stock_dispo_object.total_achat - +stock_dispo_object.total_vente + (+stock_dispo_object.quantite_inventaire||0))
        console.log("stock dispo", stock_dispo);
        const quantite_label=one_detail_control.get('quantite');
        quantite_label?.setValidators([Validators.max(stock_dispo)]);
        quantite_label?.updateValueAndValidity();
      }

      console.log("one_detail_control", one_detail_control);
    }
  }
  after_add(event: any) {
    if (event.status) {
      event.client.id_client = event.client.id_centre_client;
      this.form_details.les_centre_clients.push(event.client)
      this.reactiveForm_add_commande.patchValue({
        id_client: event.client.id_client
      })
      // this.get_details_add_commande_form(event.client.id_centre_client)
    } else {

    }
  }

  is_prix_achat_smaller(one_detail_control: any) {
    console.warn('hilal', this.form_details.les_centre_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere).prix_achat)
    this.prix_achat = this.form_details.les_centre_produit_fini.find((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere).prix_achat
  }
  selected_client() {
    console.log("id_client", this.reactiveForm_add_commande.value.id_client)
    this.un_client = this.form_details.les_centre_clients.find((un: any) => un.id_client == this.reactiveForm_add_commande.value.id_client)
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
    let one = this.form_details.les_centre_produit_fini.find((one: any) => one.code_bar == code)
    if (one) {
      this.on_change2(this.createFormScanner(code));
    } else {
      this.api.Swal_error("Cet article n'existe pas")
    }
  }

  createFormScanner(code: any): FormGroup {
    return this.formBuilder.group({
      code_bar: [code, Validators.required],
      id_matiere_premiere: ["", Validators.required],
      quantite: [1, Validators.required],
      prix_ui: ["", Validators.pattern(/^\d+$/)],
      // id_approvisionnement: [""],
    });
  }

  on_change2(one_detail_control: any) {
    if (one_detail_control.value.code_bar) {
      let dernier_prix = this.form_details.les_centre_produit_fini.find((one: any) => one.code_bar == one_detail_control.value.code_bar);
      if (dernier_prix) {
        // one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut, id_approvisionnement: dernier_prix.id_approvisionnement, id_matiere_premiere: dernier_prix.id_matiere_premiere });
        one_detail_control.patchValue({ prix_ui: dernier_prix.prix_defaut, id_matiere_premiere: dernier_prix.id_matiere_premiere });
      }
    }
    let is_added = this.f.les_details.value.findIndex((one: any) => one.id_matiere_premiere == one_detail_control.value.id_matiere_premiere);
    if (is_added !== -1) {
      const detailFormGroup = (this.reactiveForm_add_commande.get('les_details') as FormArray).at(is_added) as FormGroup;
      const currentQuantite = detailFormGroup.get('quantite')?.value || 0;
      detailFormGroup.patchValue({
        quantite: currentQuantite + 1
      });
    } else {
      (this.f.les_details as FormArray).push(one_detail_control);
    }
  }


  updateDisplayedItems() {
    const start = this.currentIndex * this.pageSize;
    const end = start + this.pageSize;
    this.displayedItems = this.form_details.les_centre_produit_fini!.slice(start, end);
  }

  onSearch(query: any) {
    this.searchQuery = query.term.toLowerCase();
    this.currentIndex = 0; // Réinitialise la recherche
    this.isSearching = true;
    this.paginateSearch();
  }

  paginateSearch() {
    if (this.searchQuery == '') {
      this.displayedItems = this.form_details.les_centre_produit_fini.slice(0, 500);
    } else {
      const filteredItems = this.form_details.les_centre_produit_fini.filter((item: any) => {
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

  selected_service() {
    if ((this.f.les_details.controls.length >= 1)) {
      this.f.les_details.clear();
    }
    this.displayedServiceItems = this.displayedItems.filter((one: any) => one.id_type_matiere_premiere == this.f.id_type_matiere_premiere.value);
  }
}
