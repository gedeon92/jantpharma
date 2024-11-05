import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js/auto';


@Component({
  selector: 'app-chiffre-affaire-par-moyen-de-paiement',
  standalone: true,
  imports: [],
  templateUrl: './chiffre-affaire-par-moyen-de-paiement.component.html',
  styleUrl: './chiffre-affaire-par-moyen-de-paiement.component.scss'
})
export class ChiffreAffaireParMoyenDePaiementComponent implements OnInit {

  chartv1: any;

  data = {
    labels: ['Billets', 'Pieces', 'Electroniques',],
    data: [12, 19, 3,]
  };
  ngOnInit(): void {
    this.init_chart(this.data);
  }

  init_chart(data: any) {

    this.chartv1 = new Chart("Mychartv1", {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Billets',
            data: data.data,
            backgroundColor: [
              'rgba(54, 162, 235, 1)',
            ],
            borderColor: [
              
            ],
          }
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
    });
  }


  

}
