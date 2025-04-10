import { Component, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-detail-tickets',
  templateUrl: './detail-tickets.component.html',
  styleUrls: ['./detail-tickets.component.css']
})
export class DetailTicketsComponent {
  @Input()
  one_tickets: any = {}
  constructor(public activeModal: NgbActiveModal) {

  }
}
