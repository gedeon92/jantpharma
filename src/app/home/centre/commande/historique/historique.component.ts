import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-historique',
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent implements OnInit , OnChanges {
  @Input()
  selected_commande: any

  ngOnInit(): void {
    console.log("selected_commande",this.selected_commande)
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log("selected_commande",this.selected_commande)
  }
}
