import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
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
export class RecetteJounaliereComponent implements OnInit {
  // @Input()
  les_commandes: any = [];
  // @Input()
  les_type_matiere_premieres: any = [];
  recette_chart: any;
  les_categories: any = [];
  recette_chart_data: any;
  loading_get_vendeurs = false;
  vendeurs: any = [];
  selected_vendeur_id: any = "";
  selected_service_id: any = "";
  somme_vente_journaliere = 0;
  somme_vente_par_service = 0;
  loading_recette_info = false;
  produit_vendu_par_service_chart: any;
  // @Input() input_filter: any;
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

  ngOnInit(): void {
    if (this.api.current_entreprise.id_privilege == 9) {
      this.selected_vendeur_id = this.api.current_entreprise.id_utilisateur;
      // this.changed_vendeur();
    }
    this.get_recette_info();
  }

  prepare_produit_vendu_par_service_chart_data(les_commandes: any) {
    this.somme_vente_par_service = 0;
    let data = les_commandes.reduce((cumul: any[], actu: any) => {
      actu.les_details.map((one_actu: any) => {
        let is_index = cumul.findIndex((one_find: any) => one_find.id_matiere_premiere == one_actu.id_matiere_premiere)
        if (is_index !== -1) {
          cumul[is_index].quantite += +one_actu.quantite
          cumul[is_index].montant_total = +cumul[is_index].quantite * +one_actu.prix_defaut
          // this.somme_vente_par_service += +cumul[is_index].montant_total;
        } else {
          cumul.push({
            id_matiere_premiere: one_actu.id_matiere_premiere,
            libelle: one_actu.libelle,
            quantite: +one_actu.quantite,
            prix_defaut: +one_actu.prix_defaut,
            montant_total: +one_actu.quantite * +one_actu.prix_defaut
          })
          // this.somme_vente_par_service = +actu.montant_total;
        }
        return one_actu
      })
      return cumul
    }, [])
    let object: any = {};
    this.somme_vente_par_service = data.reduce((cumul: any, one: any) => {
      return cumul + one.montant_total
    }, 0)
    object.data = data.map((one: any) => one.montant_total);
    object.categories = data.map((one: any) => one.libelle);
    return object;
  }
  prepare_recette_chart_data(les_commandes: any) {
    this.somme_vente_journaliere = 0;
    let les_categories: any = this.les_type_matiere_premieres.map((one: any) => one.libelle);

    const ventesParService: { [key: string]: number } = {};
    les_commandes.forEach((vente: any) => {
      const moisAnnee = `${vente.nom_service}`;
      this.somme_vente_journaliere += vente.montant_total;
      if (!ventesParService[moisAnnee]) {
        ventesParService[moisAnnee] = 0;
      }
      ventesParService[moisAnnee] += vente.total_accompte;
    });

    return les_categories.map((one_cat: any) => ventesParService[one_cat] || 0);
  }

  init_recette_chart() {

    this.recette_chart_data = this.prepare_recette_chart_data(this.les_commandes);

    var options = {
      series: [{
        name: '',
        data: this.recette_chart_data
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

    if (this.recette_chart) {
      this.recette_chart.destroy();
    }
    this.recette_chart = new ApexCharts(document.querySelector("#recette_journaliere"), options);
    this.recette_chart.render();
  }


  changed_vendeur() {
    console.log("vendeur", this.selected_vendeur_id)
    if (this.selected_vendeur_id && this.selected_service_id) {
      let commande_par_vendeur = this.les_commandes.filter((one: any) => (one.id_utilisateur == this.selected_vendeur_id && one.id_type_matiere_premiere == this.selected_service_id));

      this.produit_vendu_par_service_chart.updateSeries([
        {
          data: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).data
        }
      ]);

      this.produit_vendu_par_service_chart.updateOptions({
        xaxis: {
          categories: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).categories
        }
      });

    } else if (this.selected_vendeur_id) {
      let commande_par_vendeur = this.les_commandes.filter((one: any) => one.id_utilisateur == this.selected_vendeur_id);
      this.recette_chart.updateSeries([{
        data: this.prepare_recette_chart_data(commande_par_vendeur)
      }])

      this.produit_vendu_par_service_chart.updateSeries([
        {
          data: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).data
        }
      ]);

      this.produit_vendu_par_service_chart.updateOptions({
        xaxis: {
          categories: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).categories
        }
      });

    } else if (this.selected_service_id) {
      let commande_par_vendeur = this.les_commandes.filter((one: any) => one.id_type_matiere_premiere == this.selected_service_id);

      this.produit_vendu_par_service_chart.updateSeries([
        {
          data: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).data
        }
      ]);

      this.produit_vendu_par_service_chart.updateOptions({
        xaxis: {
          categories: this.prepare_produit_vendu_par_service_chart_data(commande_par_vendeur).categories
        }
      });

    } else {
      this.recette_chart.updateSeries([{
        data: this.prepare_recette_chart_data(this.les_commandes)
      }])

      this.produit_vendu_par_service_chart.updateSeries([
        {
          data: this.prepare_produit_vendu_par_service_chart_data(this.les_commandes).data
        }
      ]);

      this.produit_vendu_par_service_chart.updateOptions({
        xaxis: {
          categories: this.prepare_produit_vendu_par_service_chart_data(this.les_commandes).categories
        }
      });

    }
    this.recette_chart.updateOptions({
      title: {
        text: 'Recette journalière : ' + new Intl.NumberFormat('fr-FR', {
          useGrouping: true,
        }).format(this.somme_vente_journaliere) + " F CFA"
      }
    })
    this.produit_vendu_par_service_chart.updateOptions({
      title: {
        text: 'Produits vendu par service : ' + new Intl.NumberFormat('fr-FR', {
          useGrouping: true,
        }).format(this.somme_vente_par_service) + " F CFA"
      }
    })
  }

  get_recette_info() {
    Block.dots(".loaderrecette_chart");
    this.loading_recette_info = true;
    this.api.taf_post("centre_commande/get_recette_journaliere", this.filter, (reponse: any) => {
      if (reponse.status) {
        Block.remove(".loaderrecette_chart");
        this.les_commandes = this.api.transformer_commande(reponse.data.les_commandes);
        // console.warn("hello",this.les_commandes)
        this.les_type_matiere_premieres = reponse.data.les_type_matiere_premieres;
        this.vendeurs = reponse.data.les_utilisateurs;
        if (!this.recette_chart) {
          this.init_recette_chart();
        }
        if (!this.produit_vendu_par_service_chart) {
          this.init_produit_vendu_par_service_chart();
        }
        this.changed_vendeur();
        console.log("Opération effectuée avec succés sur la table recette. Réponse= ", reponse);
        // console.log("commandes= ", this.les_commandes);
      } else {
        Block.remove(".loaderrecette_chart");
        console.log("L'opération sur la table commande a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_recette_info = false;
    }, (error: any) => {
      Block.remove(".loaderrecette_chart");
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


  // recette_chart
  init_produit_vendu_par_service_chart() {
    let data = this.prepare_produit_vendu_par_service_chart_data(this.les_commandes);
    var options = {
      series: [{
        name: '',
        data: data.data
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
          }).format(val);
        },
        offsetY: -20,
        style: {
          fontSize: '12px',
          colors: ["#304758"],
          fontWeight: 'bold',
        }
      },

      xaxis: {
        categories: data.categories,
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
        text: 'Produits vendu par service : ' + new Intl.NumberFormat('fr-FR', {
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
    if (this.produit_vendu_par_service_chart) {
      this.produit_vendu_par_service_chart.destroy();
    }
    this.produit_vendu_par_service_chart = new ApexCharts(document.querySelector("#chart_produit_vendu_par_service"), options);
    this.produit_vendu_par_service_chart.render();
  }
}




