import { Component, EventEmitter, Input, Output } from '@angular/core';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import ApexCharts from 'apexcharts';
import { Block } from 'notiflix';

@Component({
  selector: 'app-recette-jounaliere',
  standalone: false,
  templateUrl: './recette-jounaliere.component.html',
  styleUrl: './recette-jounaliere.component.scss'
})
export class RecetteJounaliereComponent {
  // @Input()
  les_commandes: any = [];
  // @Input()
  les_type_matiere_premieres: any = [];
  chart: any;
  les_categories: any = [];
  chart_data: any = [];
  loading_get_vendeurs = false;
  vendeurs: any = [];
  selected_vendeur_id: any = "";
  somme_vente_journaliere = 0;
  loading_recette_info = false;
  @Input() input_filter: any;
  @Output() change_waiting = new EventEmitter();
  date: any = moment().format('YYYY-MM-DD');
  filter: any = {
    date_debut: moment().format('YYYY-MM-DD'),
    date_fin: moment().format('YYYY-MM-DD'),
    id_entreprise: this.api.current_entreprise.id_entreprise,
    id_privilege: 9
  }
  date_period_choice = 1;
  constructor(public api: ApiService) {

  }
  ngOnChanges(changes: any): void {
    console.log('changes', changes)
    // if (changes?.les_commandes?.currentValue) {
    //   this.les_commandes = changes.les_commandes.currentValue;
    //   this.init_chart(this.les_commandes);
    // }
    // if (changes?.les_type_matiere_premieres?.currentValue) {
    //   this.les_type_matiere_premieres = changes.les_type_matiere_premieres.currentValue;
    // }

  }
  ngOnInit(): void {
    if (this.api.current_entreprise.id_privilege == 9) {
      this.selected_vendeur_id = this.api.current_entreprise.id_utilisateur;
      // this.changed_vendeur();
    }
    this.get_recette_info();
    // this.get_commande()
    // alert("hello")
    // this.get_vendeur();
  }

  prepare_chart_data(les_commandes: any) {
    this.somme_vente_journaliere = 0;
    let les_categories: any = this.les_type_matiere_premieres.map((one: any) => one.libelle);
    let les_ventes_du_jour = les_commandes.filter((one: any) => one.date_heure == this.date)

    const ventesParService: { [key: string]: number } = {};
    les_ventes_du_jour.forEach((vente: any) => {
      const moisAnnee = `${vente.nom_service}`;
      this.somme_vente_journaliere += vente.montant_total;
      if (!ventesParService[moisAnnee]) {
        ventesParService[moisAnnee] = 0;
      }
      ventesParService[moisAnnee] += vente.total_accompte;
    });

    return les_categories.map((one_cat: any) => ventesParService[one_cat] || 0);
  }

  init_chart(data: any) {
    // let les_categories: any = this.les_type_matiere_premieres.map((one: any) => one.libelle);

    // let les_ventes_du_jour = this.les_commandes.filter((one: any) => one.date_heure == this.date)

    // const ventesParService: { [key: string]: number } = {};
    // les_ventes_du_jour.forEach((vente: any) => {
    //   const moisAnnee = `${vente.nom_service}`;
    //   if (!ventesParService[moisAnnee]) {
    //     ventesParService[moisAnnee] = 0;
    //   }
    //   ventesParService[moisAnnee] += vente.total_accompte;
    // });

    this.chart_data = this.prepare_chart_data(this.les_commandes);

    var options = {
      series: [{
        name: '',
        data: this.chart_data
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
          return new Intl.NumberFormat('fr-FR', {
            useGrouping: true,
          }).format(val) + " F CFA";
        },
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ["#304758"]
        }
      },

      xaxis: {
        categories: this.les_type_matiere_premieres.map((one: any) => one.libelle),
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
        text: 'Recette journalière : ' + new Intl.NumberFormat('fr-FR', {
          useGrouping: true,
        }).format(this.somme_vente_journaliere) + " F CFA",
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

  date_add() {
    this.date = moment(this.date).add(1, 'day').format("YYYY-MM-DD");
    // this.init_chart(this.les_commandes)
    console.warn(this.date)
    this.changed_vendeur()
  }
  date_substract() {
    this.date = moment(this.date).subtract(1, 'day').format("YYYY-MM-DD");
    // this.init_chart(this.les_commandes)
    console.warn(this.date)
    this.changed_vendeur()
  }

  // get_vendeur() {
  //   this.loading_get_vendeurs = true;
  //   this.api.taf_post("utilisateur/get_vendeur", { id_entreprise: this.api.current_entreprise.id_entreprise, id_privilege: 9 }, (reponse: any) => {
  //     if (reponse.status) {
  //       this.vendeurs = reponse.data.les_utilisateurs;
  //       console.log("Opération effectuée avec succés sur la table utilisateur. Réponse= ", reponse);
  //       console.log("utilisateurs= ", this.vendeurs);
  //     } else {
  //       console.log("L'opération sur la table utilisateur a échoué. Réponse= ", reponse);
  //       alert("L'opération a echoué")
  //     }
  //     this.loading_get_vendeurs = false;
  //   }, (error: any) => {
  //     this.loading_get_vendeurs = false;
  //   })
  // }

  changed_vendeur() {
    // console.log("vendeur",this.selected_vendeur_id)
    if (this.selected_vendeur_id) {
      let commande_par_vendeur = this.les_commandes.filter((one: any) => one.id_utilisateur == this.selected_vendeur_id);
      // console.log("commande par vendeur",commande_par_vendeur)
      // console.log("commande par vendeur",this.prepare_chart_data(commande_par_vendeur))
      // this.init_chart([])
      this.chart.updateSeries([{
        data: this.prepare_chart_data(commande_par_vendeur)
      }])
    } else {
      this.chart.updateSeries([{
        data: this.prepare_chart_data(this.les_commandes)
      }])
    }
    this.chart.updateOptions({
      title: {
        text: 'Recette journalière : ' + new Intl.NumberFormat('fr-FR', {
          useGrouping: true,
        }).format(this.somme_vente_journaliere) + " F CFA"
      }
    })
  }

  get_recette_info() {
    // Block.dots(".loaderchart");
    this.loading_recette_info = true;
    this.api.taf_post("centre_commande/get_recette_journaliere", this.filter, (reponse: any) => {
      if (reponse.status) {
        // Block.remove(".loaderchart");
        this.les_commandes = this.api.transformer_commande(reponse.data.les_commandes);
        this.les_type_matiere_premieres = reponse.data.les_type_matiere_premieres;
        this.vendeurs = reponse.data.les_utilisateurs;
        this.init_chart(this.les_commandes);
        // if (this.les_commandes) {
        //   this.init_chart(this.les_commandes);
        // }
        this.changed_vendeur();
        console.log("Opération effectuée avec succés sur la table recette. Réponse= ", reponse);
        // console.log("commandes= ", this.les_commandes);
      } else {
        // Block.remove(".loaderchart");
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_recette_info = false;
    }, (error: any) => {
      // Block.remove(".loaderchart");
      this.loading_recette_info = false;
    })
  }

  date_change() {
    this.get_recette_info()
  }

  date_period_choice_change() {
    if (this.date_period_choice == 1) {//Aujourd'hui
      this.filter.date_debut = this.filter.date_fin = this.api.format_current_date().jma3;
    } else if (this.date_period_choice == 2) {// Semaine
      this.filter.date_debut = moment(this.api.format_current_date().jma3).startOf("W").format("YYYY-MM-DD");
      this.filter.date_fin = moment(this.api.format_current_date().jma3).endOf("W").format("YYYY-MM-DD");
    } else if (this.date_period_choice == 3) {// Mois
      this.filter.date_debut = moment(this.api.format_current_date().jma3).startOf("M").format("YYYY-MM-DD");
      this.filter.date_fin = moment(this.filter.date_debut).endOf("M").format("YYYY-MM-DD");
    } else if (this.date_period_choice == 4) {// Autres
      // this.filter.date_debut=this.filter.date_fin;
    }
    this.get_recette_info()
    // console.warn("date",this.filter)
  }
}

