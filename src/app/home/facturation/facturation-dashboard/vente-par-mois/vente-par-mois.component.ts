import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import ApexCharts from 'apexcharts';
import { ApiService } from '../../../../service/api/api.service';
import moment from 'moment';
@Component({
  selector: 'app-vente-par-mois',
  templateUrl: './vente-par-mois.component.html',
  styleUrl: './vente-par-mois.component.scss'
})
export class VenteParMoisComponent implements OnInit, OnChanges {
  loading_get_commande = false;
  les_commandes: any = [];
  chart: any;
  les_categories:any=[];
  @Input() input_filter: any;
  @Input() is_changed = false;
  @Output() change_waiting = new EventEmitter();
  constructor(private api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    // alert('hello')
    if (changes.is_changed.currentValue == true) {
      this.get_commande();
      this.change_waiting.emit({ etat: true })
    }
  }
  ngOnInit(): void {
    this.get_commande()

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
    this.les_categories = this.genererMoisEntreDeuxDates(this.input_filter.date_debut,this.input_filter.date_fin);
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
          }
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
    this.chart = new ApexCharts(document.querySelector("#chart"), options);
    this.chart.render();
  }

  get_commande() {
    this.loading_get_commande = true;
    this.api.taf_post("facturation_commande/get", this.input_filter, (reponse: any) => {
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

  genererMoisEntreDeuxDates(dateDebut: string, dateFin: string): string[] {
    const debut = new Date(dateDebut); // Convertir la date de début
    const fin = new Date(dateFin); // Convertir la date de fin
    const moisEntreDates: string[] = []; // Tableau pour stocker les mois

    const moisFormat = (date: Date) => {
      const mois = date.toLocaleString('fr', { month: 'short' }); // Format court du mois en français
      const annee = date.getFullYear(); // Récupérer l'année
      return `${mois}-${annee}`; // Retourner 'jan-2024', 'fev-2024', etc.
    };

    // Boucle pour parcourir les mois entre les deux dates
    const currentDate = new Date(debut);
    while (currentDate <= fin) {
      moisEntreDates.push(moisFormat(currentDate)); // Ajouter le mois formaté au tableau
      currentDate.setMonth(currentDate.getMonth() + 1); // Passer au mois suivant
    }

    return moisEntreDates;
  }
}
