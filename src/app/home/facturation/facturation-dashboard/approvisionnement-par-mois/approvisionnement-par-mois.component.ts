import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import ApexCharts from 'apexcharts';
import moment from 'moment';
@Component({
  selector: 'app-approvisionnement-par-mois',
  templateUrl: './approvisionnement-par-mois.component.html',
  styleUrl: './approvisionnement-par-mois.component.scss'
})
export class ApprovisionnementParMoisComponent {
  @Input()
  les_approvisionnement_input: any = [];
  @Input() input_filter: any;
  chart: any;
  les_categories: any = [];
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes appro', changes)
    if (changes.les_approvisionnement_input.currentValue) {
      this.les_approvisionnement_input = changes.les_approvisionnement_input.currentValue;
      this.init_chart(this.les_approvisionnement_input);
    }
    if (changes?.input_filter?.currentValue) {
      this.input_filter = changes.input_filter.currentValue;
      this.init_chart(this.les_approvisionnement_input)
    }
  }
  ngOnInit(): void {
    // this.get_commande()
  }

  init_chart(data: any) {
    //  let somme_totale_vente = 0;
    //     const ventesParMois: { [key: string]: number } = {};
    //     data.forEach((vente: any) => {
    //       const mois = new Date(vente.date_heure).toLocaleString('fr', { month: 'short' }); // "Jan", "Feb", etc.
    //       const annee = moment(vente.date_heure).year(); // Récupérer l'année
    //       const moisAnnee = `${mois}-${annee}`;
    //       if (!ventesParMois[moisAnnee]) {
    //         ventesParMois[moisAnnee] = 0;
    //       }
    //       somme_totale_vente += vente.montant_total;
    //       ventesParMois[moisAnnee] += vente.montant_total; // Ajoute le montant au mois correspondant
    //     });
    //     this.les_categories = this.api.genererMoisEntreDeuxDates(this.input_filter.date_debut,this.input_filter.date_fin);
    //     const seriesData = this.les_categories.map((mois:any) => ventesParMois[mois] || 0);
    this.les_categories = this.api.genererMoisEntreDeuxDates(this.input_filter.date_debut, this.input_filter.date_fin);
    var options = {
      series: [{
        name: 'Produit',
        type: 'area',
        data: [44, 55, 31, 47, 31, 43, 26, 41, 31, 47, 33]
      }, {
        name: 'TEAM B',
        type: 'line',
        data: [55, 69, 45, 61, 43, 54, 37, 52, 44, 61, 43]
      }],
      chart: {
        height: 350,
        type: 'line',
      },
      stroke: {
        curve: 'smooth'
      },
      fill: {
        type: 'solid',
        opacity: [0.35, 1],
      },
      labels: this.les_categories,
      markers: {
        size: 0
      },
      yaxis: [
        {
          title: {
            text: 'Quantité',
          },
        },
        {
          opposite: true,
          title: {
            text: 'Coût',
          },
        },
      ],
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter: function (y: any) {
            if (typeof y !== "undefined") {
              return y.toFixed(0) + " points";
            }
            return y;
          }
        }
      },
      title: {
        text: 'Approvisionnement par mois',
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
    this.chart = new ApexCharts(document.querySelector("#chart_approvisionnement_par_mois"), options);
    this.chart.render();
  }
}
