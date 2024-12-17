import { Component } from '@angular/core';
import moment from 'moment';
import { NgxPrintService, PrintOptions } from 'ngx-print';
import { ApiService } from '../../../../service/api/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DetailsCommandeComponent } from '../../commande/details-commande/details-commande.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-details-facturation-assurance',
  templateUrl: './details-facturation-assurance.component.html',
  styleUrl: './details-facturation-assurance.component.scss'
})
export class DetailsFacturationAssuranceComponent {
  loading_get_assurance = false
  assurance: any
  id_assurance: any
  list: any[] = []
  les_commandes: any[] = []
  selected_commande: any
  sans_cadre = false
  sans_prix = false
  p: number = 1;
  selected_assurance: any
  stats: any = {
    chiffre_affaire: 0,
    nombre_produit: 0,
    nombre_vente: 0,
    dette_assurance: 0,
    chiffre_affaire_encaisse: 0,
    benefice: 0
  }
  filter: any = {
    text: "",
    assurance: "",
    date_debut: this.api.format_current_date().jma3,
    date_fin: this.api.format_current_date().jma3,
    id_etat_commande: "2",
    section: 1,
    id_etat: ""
  }
  loading_add_facturation_assurance_compte: boolean = false
  constructor(public api: ApiService, private printService: NgxPrintService, private modalService: NgbModal, public a_route: ActivatedRoute, private route: Router, private location: Location) {
  }
  ngOnInit(): void {
    this.filter.date_debut = moment().startOf('month').format("YYYY-MM-DD")
    this.filter.date_fin = moment().endOf('month').format("YYYY-MM-DD")
    this.a_route.params.subscribe((params: any) => {
      console.log("params= ", params)
      this.id_assurance = params["id_assurance"]
      this.get_assurance()
    })
  }
  get_assurance() {
    this.filter.id_entreprise = this.api.current_entreprise.id_entreprise
    this.filter.id_assurance = this.id_assurance
    this.loading_get_assurance = true;
    this.api.taf_post("facturation_assurance/get_profil", this.filter, (reponse: any) => {
      if (reponse.status) {
        this.les_commandes = this.api.transformer_commande(reponse.data)
        // console.warn('fff', this.les_commandes)
        this.selected_assurance = reponse.info_assurance[0]
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table assurance. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table assurance a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_assurance = false;
    }, (error: any) => {
      this.loading_get_assurance = false;
    })
  }

  // print
  async print_bordereau() {
    setTimeout(() => {
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'assurance_facture',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Facture_" + this.stats.somme_assurance_mensuelle + '_' + this.api.format_current_date().jma2
      });
      this.printService.print(customPrintOptions);
    }, 700);
  }
  filter_change() {
    this.p = 1
    this.list = this.les_commandes.filter((one_commande: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_commande).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_etat = this.filter.id_etat == "" || (this.filter.id_etat == '1' && + one_commande.reste_a_payer > 0) || (this.filter.id_etat == '2' && + one_commande.reste_a_payer <= 0)
      // let date_debut = !this.filter.date_debut || moment(one_commande.date_heure).isSameOrAfter(this.filter.date_debut, 'day');
      // let date_fin = !this.filter.date_fin || moment(one_commande.date_heure).isSameOrBefore(this.filter.date_fin, 'day');
      // return text && date_debut && date_fin && id_etat
      return text && id_etat
    });
    // this.get_assurance();
    this.stats = this.list.reduce((res: any, actu: any) => {
      if (actu.id_etat_commande != 3) {
        res.somme_assurance_mensuelle += actu.montant_total
        res.chiffre_affaire += actu.montant_a_payer
        res.dette_assurance += +actu.reste_a_payer
        // res.chiffre_affaire_encaisse += actu.accompte
        res.chiffre_affaire_encaisse += actu.les_details.reduce((sum: number, one_detail: any) => {
          return one_detail.les_details[one_detail.les_details.length - 1].cumul_acompte
        }, 0)
        res.benefice += actu.les_details.reduce((prev: number, actu: any) => {
          return prev + (actu.prix_achat ? (+actu.prix_ui - actu.prix_achat) * actu.quantite : 0)
        }, 0)
      }
      return res
    }, {
      chiffre_affaire: 0,
      nombre_produit: 0,
      nombre_vente: 0,
      dette_assurance: 0,
      chiffre_affaire_encaisse: 0,
      benefice: 0,
      somme_assurance_mensuelle: 0
    })

  }
  date_change() {
    this.get_assurance()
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
      if (result?.status) {
        // this.get_commande()
      } else {

      }
    })
  }
  goBack() {
    this.location.back();
  }

  next_month() {
    this.filter.date_debut = moment(this.filter.date_debut).add(1, 'month').startOf('month').format("YYYY-MM-DD");
    this.filter.date_fin = moment(this.filter.date_debut).endOf('month').format("YYYY-MM-DD");
    // console.warn('filter', this.filter)
    // this.filter_change();
    this.get_assurance();
  }

  prec_month() {
    this.filter.date_debut = moment(this.filter.date_debut).subtract(1, 'month').startOf('month').format("YYYY-MM-DD");
    this.filter.date_fin = moment(this.filter.date_debut).endOf('month').format("YYYY-MM-DD");
    // this.filter_change();
    this.get_assurance();
  }


}
