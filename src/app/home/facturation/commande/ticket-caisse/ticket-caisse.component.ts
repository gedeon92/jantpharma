import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-ticket-caisse',
  templateUrl: './ticket-caisse.component.html',
  styleUrl: './ticket-caisse.component.scss'
})
export class TicketCaisseComponent implements OnInit,OnChanges{
  selected_vente:any;
  @Input() list:any;
  @Input() commande:any;
  constructor(public api: ApiService) {

  }
  ngOnInit(): void {

  }
  ngOnChanges(changes: any): void {
    if (changes.list?.currentValue) {
      this.list=changes.list.currentValue;
      console.warn("list",this.list);
    }
    if (changes.commande?.currentValue) {
      this.selected_vente=Object.assign({},this.commande);
      this.commande=changes.commande.currentValue;
      console.warn("commande",this.commande);
    }
  }
}
