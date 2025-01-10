import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
import ApexCharts from 'apexcharts';
import { Title } from 'chart.js';

@Component({
  selector: 'app-produit-plus-vendu',
  templateUrl: './produit-plus-vendu.component.html',
  styleUrl: './produit-plus-vendu.component.scss'
})
export class ProduitPlusVenduComponent {
 @Input()
  les_commandes_input: any = [];
  chart: any;
  les_categories:any=[];
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    if (changes.les_commandes_input.currentValue) {
      this.les_commandes_input=changes.les_commandes_input.currentValue;
      this.init_chart(this.les_commandes_input);
    }

  }
  ngOnInit(): void {
    // this.get_commande()
  }

  init_chart(data: any) {
    // let somme_totale_vente = 0;
    // const ventesParMois: { [key: string]: number } = {};
    // data.forEach((vente: any) => {
    //   const mois = new Date(vente.date_heure).toLocaleString('fr', { month: 'short' }); // "Jan", "Feb", etc.
    //   const annee = moment(vente.date_heure).year(); // Récupérer l'année
    //   const moisAnnee = `${mois}-${annee}`;
    //   if (!ventesParMois[moisAnnee]) {
    //     ventesParMois[moisAnnee] = 0;
    //   }
    //   somme_totale_vente += vente.montant_total;
    //   ventesParMois[moisAnnee] += vente.montant_total; // Ajoute le montant au mois correspondant
    // });
    var options = {
      series: [44, 55, 13, 43, 22],
      chart: {
      width: 380,
      type: 'pie',
    },
    labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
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
