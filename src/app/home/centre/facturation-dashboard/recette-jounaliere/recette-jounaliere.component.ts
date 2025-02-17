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
      this.init_chart(this.les_commandes_input);
    }
    if (changes?.les_type_matiere_premieres_input?.currentValue) {
      this.les_type_matiere_premieres_input = changes.les_type_matiere_premieres_input.currentValue;
    }
    if (changes?.input_filter?.currentValue) {
      this.input_filter = changes.input_filter.currentValue;
      this.init_chart(this.les_commandes_input);
    }
  }
  ngOnInit(): void {
    // this.get_commande()
    // alert("hello")
  }

  init_chart(data: any) {
    let les_categories: any = this.les_type_matiere_premieres_input.map((one: any) => one.libelle);
    console.log("d=cat", les_categories)
    let les_ventes_du_jour=this.les_commandes_input.filter((one:any)=>one.date_heure==this.input_filter)
    les_ventes_du_jour=les_ventes_du_jour.reduce((cumul:any,actu:any)=>{
      let copy=Object.assign({},actu);
      // let is_index=cumul.findIndex((one:any)=>one[actu.nom_service]===actu.nom_service);
      let is_index=cumul.findIndex((one:any)=>one[Object.keys(one)[0]]===actu.nom_service);
      // console.warn(one[Object.keys(one)[0]])
      if (is_index!==-1) {
        cumul[is_index][actu.nom_service]+=+actu.total_accompte
      }else{
        let data={
          [actu.nom_service]:actu.total_accompte,

          // [actu.libelle]:actu.nom_service,
          // id_type_matiere_premiere:actu.id_type_matiere_premiere,
          // somme:+actu.total_accompte
        }
        cumul.push(data)
      }
      return cumul
    },[]);
    console.warn("date",les_ventes_du_jour)
    // let chart_data=les_categories.map((one_cat:any)=>{
    //   les_ventes_du_jour.map((one_vente:any)=>one_vente)
    // });
    var options = {
      series: [{
        name: 'Servings',
        data: [44, 55, 41, 67, 22]
      }],
      annotations: {
        points: [{
          x: 'Bananas',
          seriesIndex: 0,
          label: {
            borderColor: '#775DD0',
            offsetY: 0,
            style: {
              color: '#fff',
              background: '#775DD0',
            },
            text: 'Bananas are good',
          }
        }]
      },
      chart: {
        height: 350,
        type: 'bar',
      },
      plotOptions: {
        bar: {
          borderRadius: 10,
          columnWidth: '50%',
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: 0
      },
      grid: {
        row: {
          colors: ['#fff', '#f2f2f2']
        }
      },
      xaxis: {
        labels: {
          rotate: -45
        },
        categories: les_categories,
        tickPlacement: 'on'
      },
      yaxis: {
        title: {
          text: 'Somme en F CFA',
        },
      },
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
          type: "horizontal",
          shadeIntensity: 0.25,
          gradientToColors: undefined,
          inverseColors: true,
          opacityFrom: 0.85,
          opacityTo: 0.85,
          stops: [50, 0, 100]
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
      }
    };


    if (this.chart) {
      this.chart.destroy();
    }
    this.chart = new ApexCharts(document.querySelector("#recette_journaliere"), options);
    this.chart.render();
  }
}
