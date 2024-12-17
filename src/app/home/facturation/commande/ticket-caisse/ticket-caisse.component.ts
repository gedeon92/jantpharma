import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-ticket-caisse',
  templateUrl: './ticket-caisse.component.html',
  styleUrl: './ticket-caisse.component.scss'
})
export class TicketCaisseComponent implements OnInit, OnChanges {
  selected_vente: any;
  les_articles: any;
  total_montant=0;
  @Input() list: any;
  @Input() commande: any;
  constructor(public api: ApiService) {

  }
  ngOnInit(): void {

  }
  ngOnChanges(changes: any): void {
    if (changes.commande?.currentValue) {
      this.selected_vente = Object.assign({}, this.commande);
      this.commande = changes.commande.currentValue;
      console.warn("commande", this.commande);
      this.les_articles = [];
      let commande_details=Object.assign([],this.commande.les_details)
      this.les_articles = commande_details.map((one_detail: any) => {
        let current_data = this.list.filter((detail: any) => detail.id_detail_approvisionnement == one_detail.id_detail_approvisionnement)[0];
        if (one_detail?.quantite&&one_detail?.prix_ui) {
          this.total_montant+=+one_detail?.quantite*+one_detail?.prix_ui;
        }
        return {
          libelle: current_data?.libelle,
          quantite: one_detail?.quantite,
          prix_ui: one_detail?.prix_ui
        }
      });
      console.warn('details',this.les_articles)
    }
    if (changes.list?.currentValue) {
      this.list = changes.list.currentValue;
      console.warn("list", this.list);
    }
  }
}
