import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import ApexCharts from 'apexcharts';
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
      this.input_filter=changes.input_filter.currentValue;
      this.init_chart(this.les_approvisionnement_input)
    }
  }
  ngOnInit(): void {
    // this.get_commande()
  }

  init_chart(data: any) {
    // console.log("vendu", data)
    // let produits: any = [];
    // produits = data.reduce((cumul: any[], actu: any) => {
    //   actu.les_details.map((one_actu: any) => {
    //     let is_index=cumul.findIndex((one_find:any)=>one_find.id_matiere_premiere==one_actu.id_matiere_premiere)
    //     if (is_index!==-1) {
    //       cumul[is_index].quantite+=+one_actu.quantite
    //     }else{
    //       cumul.push({
    //         id_matiere_premiere:one_actu.id_matiere_premiere,
    //         libelle:one_actu.libelle,
    //         quantite:+one_actu.quantite
    //       })
    //     }
    //     return one_actu
    //   })
    //   return cumul
    // }, [])
    // // trie par desc pour trouver les produits les plus vendu
    // produits.sort((a:any,b:any)=>b.quantite - a.quantite);
    // let labels=produits.slice(0,5).map((one:any)=>one.libelle.slice(0,8));
    // let series=produits.slice(0,5).map((one:any)=>one.quantite);
    this.les_categories = this.api.genererMoisEntreDeuxDates(this.input_filter.date_debut,this.input_filter.date_fin);
    var options = {
      series: [{
      name: 'TEAM A',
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
      type:'solid',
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
        formatter: function (y:any) {
          if(typeof y !== "undefined") {
            return  y.toFixed(0) + " points";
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
