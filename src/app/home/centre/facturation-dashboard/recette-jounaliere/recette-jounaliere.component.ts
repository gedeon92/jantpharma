import { Component, EventEmitter, Input, Output } from '@angular/core';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import ApexCharts from 'apexcharts';

@Component({
  selector: 'app-recette-jounaliere',
  standalone: false,
  templateUrl: './recette-jounaliere.component.html',
  styleUrl: './recette-jounaliere.component.scss'
})
export class RecetteJounaliereComponent {
 @Input()les_commandes_input: any = [];
 @Input()les_type_matiere_premieres_input: any = [];
  chart: any;
  les_categories:any=[];
  @Input() input_filter: any;
  @Output() change_waiting = new EventEmitter();
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    if (changes.les_commandes_input.currentValue) {
      this.les_commandes_input=changes.les_commandes_input.currentValue;
      this.init_chart(this.les_commandes_input);
    }
    if (changes.les_type_matiere_premieres_input.currentValue) {
      this.les_type_matiere_premieres_input=changes.les_type_matiere_premieres_input.currentValue;
      console.warn("dd",this.les_type_matiere_premieres_input)
      // this.init_chart(this.les_commandes_input);
    }
    if (changes?.input_filter?.currentValue) {
      this.input_filter=changes.input_filter.currentValue;
    }
  }
  ngOnInit(): void {
    // this.get_commande()
    // alert("hello")
  }

  init_chart(data: any) {
    let somme_totale_vente = 0;
    const ventesParMois: { [key: string]: number } = {};
    data.forEach((vente: any) => {
      const mois = new Date(vente.date_heure).toLocaleString('fr', { month: 'short' }); // "Jan", "Feb", etc.
      const annee = moment(vente.date_heure).year(); // Récupérer l'année
      const moisAnnee = `${mois}-${annee}`;
      if (!ventesParMois[moisAnnee]) {
        ventesParMois[moisAnnee] = 0;
      }
      somme_totale_vente += vente.montant_total;
      ventesParMois[moisAnnee] += vente.montant_total; // Ajoute le montant au mois correspondant
    });
    this.les_categories = this.api.genererMoisEntreDeuxDates(this.input_filter.date_debut,this.input_filter.date_fin);
    const seriesData = this.les_categories.map((mois:any) => ventesParMois[mois] || 0);
    // console.warn("mois", seriesData)


    var options = {
      series: [{
        name: 'Evolution',
        data: seriesData
      }],
      chart: {
        height: 350,
        type: 'bar',
      },
      colors:['#4CAF50'],
      plotOptions: {
        bar: {
          borderRadius: 10,
          dataLabels: {
            position: 'top', // top, center, bottom
          },
        }
      },
      dataLabels: {
        enabled: true,
        formatter: function (val: any) {
          return ((val * 100) / somme_totale_vente || 0).toFixed(0) + "%";
        },
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ["#304758"]
        }
      },

      xaxis: {
        categories: this.les_categories,
        position: 'bottom',
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        },
        crosshairs: {
          fill: {
            type: 'gradient',
            gradient: {
              colorFrom: '#D8E3F0',
              colorTo: '#BED1E6',
              stops: [0, 100],
              opacityFrom: 0.4,
              opacityTo: 0.5,
            }
          }
        },
        tooltip: {
          enabled: true,
        }
      },
      yaxis: {
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
          formatter: function (val: any) {
            return new Intl.NumberFormat('fr-FR', {
              useGrouping: true,
            }).format(val) + " F CFA";
          },
        }

      },
      title: {
        text: 'Recettes totales du jour par services',
        // floating: true,
        offsetY: 13,
        align: 'center',
        style: {
          color: '#444'
        }
      }
    };
    if (this.chart) {
      this.chart.destroy();
    }
    this.chart = new ApexCharts(document.querySelector("#recette_journaliere"), options);
    this.chart.render();
  }
}
