import { CommonModule } from '@angular/common';
import { Component, OnInit, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';


@Component({
  selector: 'app-evolution-du-chiffre-affaire',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evolution-du-chiffre-affaire.component.html',
  styleUrl: './evolution-du-chiffre-affaire.component.scss'
})
export class EvolutionDuChiffreAffaireComponent implements OnInit {

  les_pv_caisses = input.required<any[]>();

  chartv3: any;
  data: { labels: string[], data: number[] } = {
    labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'],
    data: [0, 0, 0, 0, 0, 0, 0], // Initialisez à 0 pour chaque jour de la semaine
  };

  // Propriétés pour stocker le numéro de la semaine et le mois saisis par l'utilisateur
  semaine: number = 3; // Par défaut, semaine 1
  mois: number = new Date().getMonth(); // Par défaut, mois actuel

  ngOnInit(): void {
    this.calculer_chiffre_affaire();
    console.log("this.les_pv_caisses = ", this.les_pv_caisses());
  }
  calculer_chiffre_affaire() {
    // Réinitialiser les données à 0 avant de recalculer
    this.data.data = [0, 0, 0, 0, 0, 0, 0];

    // Parcourir les PV de caisse pour calculer le chiffre d'affaires par jour

    this.les_pv_caisses().forEach((pv_caisse: any) => {
      const date = new Date(pv_caisse.date_heure);
      const semaineDate = this.getWeekOfMonth(date);
      const moisDate = date.getMonth();

      console.log("semaineDate = ", semaineDate, "moisDate = ", moisDate, "pv_caisse = ", pv_caisse);

      // Vérifier si la semaine et le mois correspondent à ceux sélectionnés par l'utilisateur
      if (semaineDate === this.semaine && moisDate === this.mois) {
        const jourSemaine = date.getDay(); // 0 pour dimanche, 1 pour lundi, etc.

        // const chiffreAffaires = parseInt(pv_caisse.total);
        // if (!isNaN(chiffreAffaires)) {
        //   this.data.data[jourSemaine] += chiffreAffaires;
        // } else {
        //   console.error("Le chiffre d'affaires de pv_caisse n'est pas un nombre :", pv_caisse.total);
        // }

        // Ajouter le chiffre d'affaires du PV au jour correspondant
        this.data.data[jourSemaine] += parseInt(pv_caisse.total); // Assurez-vous que pv_caisse est une valeur numérique
        
      }else {
           console.error("Le chiffre d'affaires de pv_caisse n'est pas un nombre :",parseInt(pv_caisse.total));
         }
    });
    console.log("data.data = ", this.data.data);

    // Mettre à jour le graphique après le calcul
    this.init_chart();
  }

  mettreAJourFiltre() {
    this.calculer_chiffre_affaire();
  }

  getWeekOfMonth(date: Date): number {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const firstDayOfWeek = firstDayOfMonth.getDay(); // 0 (Dimanche) à 6 (Samedi)
    const offset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1; // Si le premier jour est un Dimanche, on décale de 6 jours, sinon on décale de firstDayOfWeek - 1 jours

    const dayOfMonth = date.getDate();
    const weekNumber = Math.ceil((dayOfMonth + offset) / 7);

    return weekNumber;
  }


  init_chart() {
    if (this.chartv3) {
      this.chartv3.destroy(); // Détruire l'ancien graphique s'il existe
    }

    this.chartv3 = new Chart("Mychartv3", {
      type: 'bar',
      data: {
        labels: this.data.labels,
        datasets: [
          {
            label: 'Chiffre d\'affaire',
            data: this.data.data,
            backgroundColor: [
              'rgba(54, 162, 235, 1)',
              'rgba(255, 99, 132, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
              'rgba(231,233,237)',
            ],
          },
        ],
      },
      options: {
        aspectRatio: 2.5,
        plugins: {
          title: {
            display: true,
            text: 'Evolution du Chiffre d\'affaire'
          },
          legend: {
            display: true
          }
        }
      }
    });
  }
}

