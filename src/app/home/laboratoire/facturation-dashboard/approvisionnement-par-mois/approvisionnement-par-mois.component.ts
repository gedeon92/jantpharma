import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import ApexCharts from 'apexcharts';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule],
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
  constructor(private api: LaboratoireService,public api1:ApiService) {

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
    const ventesParMois: { [key: string]: number } = {};
    data.forEach((vente: any) => {
      const mois = new Date(vente.date_arrivee).toLocaleString('fr', { month: 'short' }); // "Jan", "Feb", etc.
      const annee = moment(vente.date_arrivee).year(); // Récupérer l'année
      const moisAnnee = `${mois}-${annee}`;
      if (!ventesParMois[moisAnnee]) {
        ventesParMois[moisAnnee] = 0;
      }
      ventesParMois[moisAnnee] += vente.quantite; // Ajoute le montant au mois correspondant
    });
    this.les_categories = this.api1.genererMoisEntreDeuxDates(this.input_filter.date_debut, this.input_filter.date_fin);
    const seriesData = this.les_categories.map((mois: any) => ventesParMois[mois] || 0);
    // console.warn('par appro',seriesData)
    var options = {
      series: [{
        name: "qauntité",
        data: seriesData
      }],
      chart: {
        height: 350,
        type: 'line',
        zoom: {
          enabled: false
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'straight'
      },
      title: {
        text: 'Qauntité d\'approvisionnement par mois',
        align: 'left'
      },
      grid: {
        row: {
          colors: ['#f3f3f3', 'transparent'], // takes an array which will be repeated on columns
          opacity: 0.5
        },
      },
      xaxis: {
        categories: this.les_categories,
      }
    };
    // var options = {
    //   series: [{
    //     name: 'Appro',
    //     data: seriesData
    //   }],
    //   chart: {
    //     type: 'area',
    //     stacked: false,
    //     height: 350,
    //     zoom: {
    //       type: 'x',
    //       enabled: true,
    //       autoScaleYaxis: true
    //     },
    //     toolbar: {
    //       autoSelected: 'zoom'
    //     }
    //   },
    //   dataLabels: {
    //     enabled: false
    //   },
    //   markers: {
    //     size: 0,
    //   },
    //   title: {
    //     text: 'Approvisionnement par mois',
    //     align: 'left'
    //   },
    //   fill: {
    //     type: 'gradient',
    //     gradient: {
    //       shadeIntensity: 1,
    //       inverseColors: false,
    //       opacityFrom: 0.5,
    //       opacityTo: 0,
    //       stops: [0, 90, 100]
    //     },
    //   },
    //   yaxis: {
    //     labels: {
    //       formatter: function (val: any) {
    //         return (val / 1000000).toFixed(0);
    //       },
    //     },
    //     title: {
    //       text: 'Coût'
    //     },
    //   },
    //   xaxis: {
    //     categories: this.les_categories,
    //     // type: 'time',
    //   },
    //   tooltip: {
    //     shared: false,
    //     y: {
    //       formatter: function (val: any) {
    //         return (val / 1000000).toFixed(0)
    //       }
    //     }
    //   }
    // };

    if (this.chart) {
      this.chart.destroy();
    }
    this.chart = new ApexCharts(document.querySelector("#chart_approvisionnement_par_mois"), options);
    this.chart.render();
  }
}
