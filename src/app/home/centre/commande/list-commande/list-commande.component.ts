import { map } from 'rxjs';
import { Component, ElementRef, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
declare var $: any;

import { NgxPrintService, PrintOptions } from 'ngx-print';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DetailsCommandeComponent } from '../details-commande/details-commande.component';
import { AddCommandeComponent } from '../add-commande/add-commande.component';
import { EditCommandeComponent } from '../edit-commande/edit-commande.component';
import { AddAccompteComponent } from '../../../facturation/accompte/add-accompte/add-accompte.component';
import { SioService } from '../../../../service/sio/sio.service';

@Component({
  selector: 'app-list-commande',
  templateUrl: './list-commande.component.html',
  styleUrls: ['./list-commande.component.scss']
})
export class ListCommandeComponent implements OnChanges {
  @ViewChild('closseAddCommandeModal') closseAddCommandeModal!: ElementRef;
  @ViewChild('closseUpdateCommandeModal') closseUpdateCommandeModal!: ElementRef;

  loading_get_commande = false
  loading_demande_annulation_commande = false
  list: any[] = []
  selected_commande: any = undefined
  commande_to_edit: any = undefined
  loading_delete_commande = false
  allow_to_print = false;
  select_date: any
  service_vente:any=[];
  service_vente_total=0;
  filter: any = {
    text: "",
    client: "",
    date_debut: "",
    date_fin: "",
    id_etat_commande: "2",
    section: 1,
    id_etat: ""
  }
  les_statistiques: any[] = []
  p: number = 1;
  loading_get_etat_commande = false;

  CT_MOI = false;
  les_commandes: any[] = []

  sans_cadre: boolean = false
  sans_prix: boolean = false
  stats: any = {
    chiffre_affaire: 0,
    nombre_produit: 0,
    nombre_vente: 0,
    dette_client: 0,
    chiffre_affaire_encaisse: 0,
    benefice: 0
  }
  date_period_choice = 1;
  constructor(public api: ApiService, private printService: NgxPrintService, private modalService: NgbModal, private sio: SioService) { }


  ngOnInit(): void {
    if (this.api.current_entreprise?.id_privilege == 7) this.filter.section = 3
    this.filter.date_debut = moment().format("YYYY-MM-DD")
    this.filter.date_fin = moment().format("YYYY-MM-DD")
    this.date_period_choice_change();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("ngOnChanges ListCommande = ", changes)
    this.section_change(this.filter.section || 1)
  }

  get_commande() {
    this.filter.id_entreprise = this.api.current_entreprise.id_entreprise
    this.loading_get_commande = true;
    this.api.taf_post("centre_commande/get", this.filter, (reponse: any) => {
      if (reponse.status) {
        this.les_statistiques = reponse.data.reduce((res: any[], actu: any) => {
          let date_heure = moment(actu.date_heure).format("YYYY-MM-DD")
          let date_is_existe = res.findIndex((one: any) => one.date_heure == date_heure)
          if (date_is_existe != -1) {

          } else {
            let object: any = {
              date_heure: date_heure,
              les_produits: []
            }
            let produit_existe = object.les_produits.findIndex((un: any) => un.id_produit_fini_commercial == actu?.id_produit_fini_commercial && actu.date_heure == date_heure)
            if (produit_existe != -1) {

            } else {
              object.les_produits.push({
                id_produit_fini_commercial: actu?.id_produit_fini_commercial,
                libelle: actu?.libelle
              })
            }
            res.push(object)
          }
          return res;
        }, []);

        console.log("les_statistiques", this.les_statistiques)
        // vente par vendeur
        let vente_par_vendeur=(this.api.current_entreprise.id_privilege==9)?reponse.data.filter((one:any)=>one.id_utilisateur==this.api.current_entreprise.id_utilisateur):reponse.data
        console.warn("Vente vendeur",vente_par_vendeur);
        this.service_vente_total=0;
        this.api.les_commandes = this.api.transformer_commande(vente_par_vendeur);
        this.service_vente=this.api.les_commandes.reduce((cumul:any,actu:any)=>{
          let is_index=cumul.findIndex((one:any)=>one.id_type_matiere_premiere==actu.id_type_matiere_premiere);
          this.service_vente_total+= +actu.montant_total;
          if (is_index!==-1) {
            cumul[is_index].somme_vente+= +actu.montant_total
          }else{
            let donne={
              nom_service:actu.nom_service,
              somme_vente:+actu.montant_total,
              id_type_matiere_premiere:actu.id_type_matiere_premiere
            }
            cumul.push(donne)
          }
          return cumul
        },[]);
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("commandes= ", this.api.les_commandes);
        if (this.allow_to_print) {
          this.print_bordereau(false, this.api.les_commandes[0], false);
        }
        this.section_change(this.filter.section || 1)
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_commande = false;
    }, (error: any) => {
      this.loading_get_commande = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.api.les_commandes.unshift(event.commande)
      this.CT_MOI = true;
      // this.sio.emit("message", { type: "after_add_commande", token: this.api.token.token_key })
      // this.closseAddCommandeModal.nativeElement.click();

      this.sio.emit("message", { type: "after_add_commande", token: this.api.token.token_key })
      // this.get_commande();
    } else {

    }

  }
  after_edit(event: any) {
    alert('zeee')
    if (event.status) {
      this.CT_MOI = true;
      // this.sio.emit("message", { type: "after_edit_commande", token: this.api.token.token_key })
      this.get_commande();
      this.closseUpdateCommandeModal.nativeElement.click();
    } else {

    }

  }
  voir_plus(one_commande: any) {
    this.selected_commande = one_commande
  }
  on_click_edit(one_commande: any) {
    this.commande_to_edit = one_commande
  }
  on_close_modal_edit() {
    this.commande_to_edit = undefined
  }
  date_change() {
    this.get_commande()
  }
  date_period_choice_change() {
    if (this.date_period_choice == 1) {//Aujourd'hui
      this.filter.date_debut = this.filter.date_fin = this.api.format_current_date().jma3;
    } else if (this.date_period_choice == 2) {// Semaine
      this.filter.date_debut = moment(this.api.format_current_date().jma3).startOf("W").format("YYYY-MM-DD");
      this.filter.date_fin = moment(this.api.format_current_date().jma3).endOf("W").format("YYYY-MM-DD");
    } else if (this.date_period_choice == 3) {// Mois
      this.filter.date_debut = moment(this.api.format_current_date().jma3).startOf("M").format("YYYY-MM-DD");
      this.filter.date_fin = moment(this.filter.date_debut).endOf("M").format("YYYY-MM-DD");
    } else if (this.date_period_choice == 4) {// Autres
      // this.filter.date_debut=this.filter.date_fin;
    }
    this.get_commande()
    // console.warn("date",this.filter)
  }
  filter_change() {
    this.p = 1
    this.list = this.les_commandes.filter((one_commande: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_commande).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_etat = this.filter.id_etat == "" || (this.filter.id_etat == '1' && + one_commande.reste_a_payer > 0) || (this.filter.id_etat == '2' && + one_commande.reste_a_payer <= 0)
      let date_debut = !this.filter.date_debut || moment(one_commande.date_heure).isSameOrAfter(this.filter.date_debut, 'day');
      let date_fin = !this.filter.date_fin || moment(one_commande.date_heure).isSameOrBefore(this.filter.date_fin, 'day');
      return text && date_debut && date_fin && id_etat
    })
    this.stats = this.list.reduce((res: any, actu: any) => {
      res.chiffre_affaire += actu.montant_a_payer
      res.dette_client += +actu.reste_a_payer
      // res.chiffre_affaire_encaisse += actu.accompte
      // res.benefice += actu.prix_achat ? (+actu.prix_ui - actu.prix_achat) * actu.quantite : 0
      res.chiffre_affaire_encaisse += actu.les_details.reduce((sum: number, one_detail: any) => {
        return one_detail.les_details[one_detail.les_details.length - 1].cumul_acompte
      }, 0)
      res.benefice += actu.les_details.reduce((prev: number, actu: any) => {
        return prev + ((actu.prix_achat && actu.prix_defaut) ? (+actu.prix_defaut - actu.prix_achat) * actu.quantite : 0)
      }, 0)
      return res
    }, {
      chiffre_affaire: 0,
      nombre_produit: 0,
      nombre_vente: 0,
      dette_client: 0,
      chiffre_affaire_encaisse: 0,
      benefice: 0
    })
  }
  is_in_section(data: any[]) {
    return data.filter((one: any) => {
      switch (this.filter.section) {
        case 1:// vente
          return [2, 4, 5].indexOf(one.id_etat_commande) != -1
        case 2:// devis
          return [6].indexOf(one.id_etat_commande) != -1
        // case 3:// commande
        //   return [1].indexOf(one.id_etat_commande) != -1 && +one.total_accompte == 0
        case 4:// commande
          return [3].indexOf(one.id_etat_commande) != -1
        default:// vente incorrect
          return [null].indexOf(one.id_etat_commande) != -1
      }
    })
  }
  section_change(type: number) {
    this.filter.section = type
    this.les_commandes = this.api.les_commandes.filter((one: any) => {
      switch (this.filter.section) {
        case 1:// vente
          return [1, 2, 4, 5].indexOf(one.id_etat_commande) != -1
        case 2:// devis
          return [6].indexOf(one.id_etat_commande) != -1
        // case 3:// commande
        //   return [1, 2, 4, 5].indexOf(one.id_etat_commande) != -1 && +one.total_accompte == 0
        case 4:// commande
          return [3, 7].indexOf(one.id_etat_commande) != -1
        default:// vente incorrect
          return [null].indexOf(one.id_etat_commande) != -1
      }
    })
    console.log("filtered liste= ", this.list)
    this.filter_change()
  }
  on_click_date(enent: any) {
    this.select_date = enent.dateStr
    console.log("select_date", this.select_date)
    $('#modal_add_commande').modal('show');
  }

  // print
  async print_bordereau(sans_cadre: boolean, one_commande: any, sans_prix: boolean) {
    this.sans_cadre = sans_cadre || false
    this.sans_prix = sans_prix || false
    this.selected_commande = one_commande
    console.log("selected_commande= ", this.selected_commande)
    setTimeout(() => {
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'print-ticket-de-caisse',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Facture_" + one_commande.id_commande.toString().padStart(4, '0')
      });
      this.printService.print(customPrintOptions);
      this.allow_to_print = false;
    }, 700);
  }
  openModal_detail_commande(selected_commande: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsCommandeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.selected_commande = selected_commande;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      // this.section_change(this.filter.section || 1)
      if (result?.one_com) {
        let one_com = result?.one_com
        let commande_index = this.list.findIndex((one: any) => one.id_commande == one_com.id_commande)
        this.list[commande_index] = one_com
      } else {

      }
    })
  }
  openModal_add_commande() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddCommandeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.select_date = this.select_date;
    modalRef.componentInstance.id_etat_commande = '2';
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.allow_to_print = true;
        this.get_commande(); // je rapelle la requête car le code du dessus ne raffraichit pas le calcul du chiffrage (chiffre affaire, bénéfice ...)
        this.openModal_add_commande();
      } else {
        this.section_change(this.filter.section || 1)
      }
      // this.get_commande();
    })
  }
  openModal_edit_commande(commande_to_edit: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditCommandeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.commande_to_edit = commande_to_edit
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        let new_data = this.api.transformer_commande(result.data)[0]
        // console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("new_data on listCommande= ", new_data);
        // mettre à jour les données actuelles
        // let index = this.api.les_commandes.findIndex((one: any) => one.id_commande == new_data.id_commande)
        // this.api.les_commandes[index] = new_data
        this.get_commande();
        // this.section_change(this.filter.section || 1)
      } else {
        // this.section_change(this.filter.section || 1)
      }
    })
  }
  openModal_add_accompte(commande_to_edit: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddAccompteComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.commande_to_edit = commande_to_edit
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_commande()
      } else {
      }
    })
  }

  get_article_titles(one_commande: any) {
    return one_commande.les_details.map((one_detail: any) => one_detail.libelle + '(' + one_detail.quantite + ')').join(' , ')
  }

  // demande d'annulation de commande
  async demande_annulation_commande(commande: any) {
    this.loading_demande_annulation_commande = true;
    if (!await this.api.Swal_confirm('Êtes vous sûr de vouloir demander l\'annulation ', '')) {
      return;
    }

    let command_to_send: any = {};
    command_to_send.id_commande = commande.id_commande;
    command_to_send.id_client = commande.id_client;
    command_to_send.id_mode_de_paiement = commande.id_mode_de_paiement;
    command_to_send.id_etat_commande = commande.id_etat_commande;
    command_to_send.date_heure = commande.date_heure;
    command_to_send.id_type_matiere_premiere = commande.id_type_matiere_premiere;
    command_to_send.id_etat_commande = 7;
    console.warn("cmd",{data:command_to_send,condition:{id_commande:command_to_send.id_commande}});
    // return;
    this.loading_demande_annulation_commande = true;
    this.api.taf_post('centre_commande/edit_etat_commande', {data:command_to_send,condition:{id_commande:command_to_send.id_commande}}, (reponse: any) => {
      if (reponse.status) {
        console.log('Opération effectuée avec succés sur la table commande. Réponse= ', reponse);
        this.api.Swal_success('Opération effectuée avec succés');
        this.get_commande();
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué");
      }
      this.loading_demande_annulation_commande = false;
    },
      (error: any) => {
        this.loading_demande_annulation_commande = false;
      }
    );
  }

}
