import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
    standalone: true,
    imports: [ReactiveFormsModule, NgSelectModule, CommonModule],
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
