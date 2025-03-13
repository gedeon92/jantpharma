import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
import ApexCharts from 'apexcharts';
import { Title } from 'chart.js';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
  selector: 'app-produit-plus-vendu',
  templateUrl: './produit-plus-vendu.component.html',
  styleUrl: './produit-plus-vendu.component.scss'
})
export class ProduitPlusVenduComponent {
  @Input()
  les_commandes_input: any = [];
  chart: any;
  les_categories: any = [];
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    if (changes.les_commandes_input.currentValue) {
      this.les_commandes_input = changes.les_commandes_input.currentValue;
      this.init_chart(this.les_commandes_input);
    }

  }
  ngOnInit(): void {
    // this.get_commande()
  }

  init_chart(data: any) {
    console.log("vendu", data)
    let produits: any = [];
    produits = data.reduce((cumul: any[], actu: any) => {
      actu.les_details.map((one_actu: any) => {
        let is_index = cumul.findIndex((one_find: any) => one_find.id_matiere_premiere == one_actu.id_matiere_premiere)
        if (is_index !== -1) {
          cumul[is_index].quantite += +one_actu.quantite
        } else {
          cumul.push({
            id_matiere_premiere: one_actu.id_matiere_premiere,
            libelle: one_actu.libelle,
            quantite: +one_actu.quantite
          })
        }
        return one_actu
      })
      return cumul
    }, [])
    // trie par desc pour trouver les produits les plus vendu
    produits.sort((a: any, b: any) => b.quantite - a.quantite);
    let labels = produits.slice(0, 5).map((one: any) => one.libelle);
    let series = produits.slice(0, 5).map((one: any) => one.quantite);
    var options = {
      series: series,
      chart: {
        width: 500,
        type: 'pie',
      },
      legend: {
        position: 'bottom'
      },
      labels: labels,
      responsive: [{
        breakpoint: 480,
        options: {
          chart: {
            width: 200
          },
          legend: {
            position: 'bottom'
          }
        }
      }],
      title: {
        text: 'Produits les plus vendus',
        // floating: true,
        offsetY: 5,
        align: 'center',
        style: {
          color: '#444'
        }
      }
    };
    if (this.chart) {
      this.chart.destroy();
    }
    this.chart = new ApexCharts(document.querySelector("#chart_produit_plus_vendu"), options);
    this.chart.render();
  }
}
