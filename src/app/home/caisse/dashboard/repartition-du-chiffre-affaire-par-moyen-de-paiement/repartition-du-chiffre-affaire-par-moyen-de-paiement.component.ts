import { Component, OnInit } from '@angular/core';
import { Chart } from 'chart.js';
@Component({
  selector: 'app-repartition-du-chiffre-affaire-par-moyen-de-paiement',
  standalone: true,
  imports: [],
  templateUrl: './repartition-du-chiffre-affaire-par-moyen-de-paiement.component.html',
  styleUrl: './repartition-du-chiffre-affaire-par-moyen-de-paiement.component.scss'
})
export class RepartitionDuChiffreAffaireParMoyenDePaiementComponent implements OnInit {

  chartv2: any;

  data = {
    labels: ['Billets', 'Pieces', 'Electroniques',],
    data: [12000000, 600000, 4000000,],
  }

  ngOnInit(): void {
    this.init_chart(this.data);
  }

  init_chart(data: any) {

    this.chartv2 = new Chart("Mychartv2", {
      type: 'doughnut',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Billets',
            data: [data.data[0], data.data[1], data.data[2]],
            backgroundColor: [
              'rgba(54, 162, 235, 1)',
              'rgba(255, 99, 132, 1)',
              'rgba(255, 206, 86, 1)',
            ],
            borderColor: [
              
            ],
          },
        ],
      },
      options: {
        aspectRatio: 2.5,
        plugins: {
          title: {
            display: true,
            text: 'Chiffre d\'affaire par moyen de paiement'
          },
          legend: {
            display: true
          }
        }
      }
    })
  }
}
