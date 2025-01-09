import { Component, OnInit } from '@angular/core';
import ApexCharts from 'apexcharts';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
@Component({
  selector: 'app-vente-par-mois',
  templateUrl: './vente-par-mois.component.html',
  styleUrl: './vente-par-mois.component.scss'
})
export class VenteParMoisComponent implements OnInit {
  loading_get_commande = false;
  les_commandes: any = [];
  chart: any;
  constructor(private api: ApiService) {

  }
  ngOnInit(): void {
    this.get_commande()

  }

  init_chart(data: any) {
    let somme_totale_vente = 0;
    const ventesParMois: { [key: string]: number } = {};
    data.forEach((vente: any) => {
      const mois = new Date(vente.date_heure).toLocaleString('en', { month: 'short' }); // "Jan", "Feb", etc.
      if (!ventesParMois[mois]) {
        ventesParMois[mois] = 0;
      }
      somme_totale_vente += vente.montant_total;
      ventesParMois[mois] += vente.montant_total; // Ajoute le montant au mois correspondant
    });
    const categories = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const seriesData = categories.map(mois => ventesParMois[mois] || 0);
    console.warn("mois", seriesData)


    var options = {
      series: [{
        name: 'Evolution',
        data: seriesData
      }],
      chart: {
        height: 350,
        type: 'bar',
      },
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
          return ((val * 100) / somme_totale_vente).toFixed(0) + "%";
        },
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ["#304758"]
        }
      },

      xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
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
          }
        }

      },
      // title: {
      //   text: 'Volume de ventes par mois',
      //   floating: true,
      //   offsetY: 330,
      //   align: 'center',
      //   style: {
      //     color: '#444'
      //   }
      // }
    };
    if (this.chart) {
      this.chart.destroy();
    }
    this.chart = new ApexCharts(document.querySelector("#chart"), options);
    this.chart.render();

  }

  get_commande() {
    this.loading_get_commande = true;
    this.api.taf_post("facturation_commande/get", { id_entreprise: this.api.current_entreprise.id_entreprise, date_debut: '2024-01-01', date_fin: '2024-12-31' }, (reponse: any) => {
      if (reponse.status) {
        this.les_commandes = this.api.transformer_commande(reponse.data);
        if (this.les_commandes) {
          this.init_chart(this.les_commandes);
        }
        console.log("Opération effectuée avec succés sur la table commande. Réponse= ", reponse);
        console.log("commandes= ", this.les_commandes);
      } else {
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_commande = false;
    }, (error: any) => {
      this.loading_get_commande = false;
    })
  }
}
