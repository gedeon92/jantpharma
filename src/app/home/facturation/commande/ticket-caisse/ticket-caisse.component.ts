import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-ticket-caisse',
  templateUrl: './ticket-caisse.component.html',
  styleUrl: './ticket-caisse.component.scss'
})
export class TicketCaisseComponent {
  @Input() selected_vente:any;
  constructor(public api: ApiService) {

  }
}
