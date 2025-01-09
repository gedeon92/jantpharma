import { Component, OnInit } from '@angular/core';
import ApexCharts from 'apexcharts';
@Component({
  selector: 'app-vente-par-mois',
  templateUrl: './vente-par-mois.component.html',
  styleUrl: './vente-par-mois.component.scss'
})
export class VenteParMoisComponent implements OnInit {
  ngOnInit(): void {
    this.init_chart();
  }

  init_chart() {
    var options = {
      series: [{
      name: 'Inflation',
      data: [2.3, 3.1, 4.0, 10.1, 4.0, 3.6, 3.2, 2.3, 1.4, 0.8, 0.5, 0.2]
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
      formatter: function (val:any) {
        return val + "%";
      },
      offsetY: -20,
      style: {
        fontSize: '12px',
        colors: ["#304758"]
      }
    },

    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      position: 'top',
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
        formatter: function (val:any) {
          return val + "%";
        }
      }

    },
    title: {
      text: 'Monthly Inflation in Argentina, 2002',
      floating: true,
      offsetY: 330,
      align: 'center',
      style: {
        color: '#444'
      }
    }
    };

    var chart = new ApexCharts(document.querySelector("#chart"), options);
    chart.render();
  }
  // var options = {
  //   series: [{
  //     name: 'Marine Sprite',
  //     data: [44, 55, 41, 37, 22, 43, 21]
  //   }, {
  //     name: 'Striking Calf',
  //     data: [53, 32, 33, 52, 13, 43, 32]
  //   }, {
  //     name: 'Tank Picture',
  //     data: [12, 17, 11, 9, 15, 11, 20]
  //   }, {
  //     name: 'Bucket Slope',
  //     data: [9, 7, 5, 8, 6, 9, 4]
  //   }, {
  //     name: 'Reborn Kid',
  //     data: [25, 12, 19, 32, 25, 24, 10]
  //   }],
  //   chart: {
  //     type: 'bar',
  //     height: 350,
  //     stacked: true,
  //     stackType: '100%'
  //   },
  //   plotOptions: {
  //     bar: {
  //       horizontal: true,
  //     },
  //   },
  //   stroke: {
  //     width: 1,
  //     colors: ['#fff']
  //   },
  //   title: {
  //     text: '100% Stacked Bar'
  //   },
  //   xaxis: {
  //     categories: [2008, 2009, 2010, 2011, 2012, 2013, 2014],
  //   },
  //   tooltip: {
  //     y: {
  //       formatter: function (val: any) {
  //         return val + "K"
  //       }
  //     }
  //   },
  //   fill: {
  //     opacity: 1

  //   },
  //   legend: {
  //     position: 'top',
  //     horizontalAlign: 'left',
  //     offsetX: 40
  //   }
  // };

  // var chart = new ApexCharts(document.querySelector("#chart"), options);
  // chart.render();
}
