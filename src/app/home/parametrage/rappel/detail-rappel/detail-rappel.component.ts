import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-detail-rappel',
  standalone: true,
  imports: [],
  templateUrl: './detail-rappel.component.html',
  styleUrl: './detail-rappel.component.scss'
})
export class DetailRappelComponent {
  constructor(public activeModal: NgbActiveModal) {

  }
}
