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
  total_montant = 0;
  @Input() ticket_data: any;
  // @Input() list: any;
  // @Input() commande: any;
  constructor(public api: ApiService) {

  }
  ngOnInit(): void {

  }
  ngOnChanges(changes: any): void {
    console.warn("changes", changes);
    if (changes.ticket_data?.currentValue) {
      this.ticket_data = changes.ticket_data.currentValue;
      console.warn("ticket_data", this.ticket_data);
    }
  }
}
