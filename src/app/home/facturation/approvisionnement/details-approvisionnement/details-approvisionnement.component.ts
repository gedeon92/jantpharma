import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-details-approvisionnement',
  templateUrl: './details-approvisionnement.component.html',
  styleUrl: './details-approvisionnement.component.scss'
})
export class DetailsApprovisionnementComponent implements OnInit{
  @Input()
  selected_approvisionnement: any;
  constructor(public activeModal: NgbActiveModal) {

  }


  ngOnInit(): void {
    console.log("selected_commande", this.selected_approvisionnement)

  }

}
