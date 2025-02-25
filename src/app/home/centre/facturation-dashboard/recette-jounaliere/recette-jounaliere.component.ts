import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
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
  @Input() les_commandes_input: any = [];
  @Input() les_type_matiere_premieres_input: any = [];
  chart: any;
  les_categories: any = [];
  @Input() input_filter: any;
  @Output() change_waiting = new EventEmitter();
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    if (changes?.les_commandes_input?.currentValue) {
      this.les_commandes_input = changes.les_commandes_input.currentValue;
      // this.init_chart(this.les_commandes_input);
      if (this.les_commandes_input) {
        this.init_chart(this.les_commandes_input);
      }
    }
    if (changes?.les_type_matiere_premieres_input?.currentValue) {
      this.les_type_matiere_premieres_input = changes.les_type_matiere_premieres_input.currentValue;
      if (this.les_commandes_input) {
        this.init_chart(this.les_commandes_input);
      }
    }
    if (changes?.input_filter?.currentValue) {
      this.input_filter = changes.input_filter.currentValue;
      if (this.les_commandes_input) {
        this.init_chart(this.les_commandes_input);
      }
    }
    this.chart.update();
  }
  ngOnInit(): void {
    // this.get_commande()
    // alert("hello")
  }


  init_chart(data: any) {
    let les_categories: any = this.les_type_matiere_premieres_input.map((one: any) => one.libelle);

    let les_ventes_du_jour = this.les_commandes_input.filter((one: any) => one.date_heure == this.input_filter)

    const ventesParService: { [key: string]: number } = {};
    les_ventes_du_jour.forEach((vente: any) => {
      const moisAnnee = `${vente.nom_service}`;
      if (!ventesParService[moisAnnee]) {
        ventesParService[moisAnnee] = 0;
      }
      ventesParService[moisAnnee] += vente.total_accompte;
    });

    let chart_data = les_categories.map((one_cat: any) => ventesParService[one_cat] || 0);
    // console.warn("log log",this.les_categories)
    // console.warn("log log matiere",this.les_type_matiere_premieres_input.map((one: any) => one.libelle))
    // console.warn("log log vente",ventesParService)

    var options = {
      series: [{
        name: '',
        data: chart_data
      }],
      chart: {
        height: 350,
        type: 'bar',
      },
      colors: ['#4CAF50'],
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
          return ((val) + " F CFA");
        },
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ["#304758"]
        }
      },

      xaxis: {
        categories: this.les_type_matiere_premieres_input.map((one: any) => one.libelle),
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
        text: 'Volume de ventes par mois',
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
    // var options = {
    //   series: [{
    //     name: '',
    //     data: chart_data,
    //   }],
    //   annotations: {
    //     points: [{
    //       x: 'Bananas',
    //       seriesIndex: 0,
    //       label: {
    //         borderColor: '#775DD0',
    //         offsetY: 0,
    //         style: {
    //           color: '#fff',
    //           background: '#775DD0',
    //         },
    //         text: 'Bananas are good',
    //       }
    //     }]
    //   },
    //   chart: {
    //     height: 350,
    //     type: 'bar',
    //   },
    //   plotOptions: {
    //     bar: {
    //       borderRadius: 10,
    //       columnWidth: '50%',
    //     }
    //   },
    //   dataLabels: {
    //     enabled: false
    //   },
    //   stroke: {
    //     width: 0
    //   },
    //   grid: {
    //     row: {
    //       colors: ['#fff', '#f2f2f2']
    //     }
    //   },
    //   xaxis: {
    //     labels: {
    //       rotate: -45
    //     },
    //     categories: les_categories,
    //     tickPlacement: 'on'
    //   },
    //   yaxis: {
    //     title: {
    //       text: 'Recette journalière en F CFA',
    //     },
    //   },
    //   fill: {
    //     type: 'gradient',
    //     gradient: {
    //       shade: 'light',
    //       type: "horizontal",
    //       shadeIntensity: 0.25,
    //       gradientToColors: undefined,
    //       inverseColors: true,
    //       opacityFrom: 0.85,
    //       opacityTo: 0.85,
    //       stops: [50, 0, 100]
    //     },
    //     title: {
    //       text: 'Volume de ventes par mois',
    //       // floating: true,
    //       offsetY: 13,
    //       align: 'center',
    //       style: {
    //         color: '#444'
    //       }
    //     }
    //   }
    // };
  }
}
