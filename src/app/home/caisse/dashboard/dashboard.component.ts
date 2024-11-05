import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ChiffreAffaireParMoyenDePaiementComponent } from './chiffre-affaire-par-moyen-de-paiement/chiffre-affaire-par-moyen-de-paiement.component';
import { EvolutionDuChiffreAffaireComponent } from './evolution-du-chiffre-affaire/evolution-du-chiffre-affaire.component';
import { RepartitionDuChiffreAffaireParMoyenDePaiementComponent } from './repartition-du-chiffre-affaire-par-moyen-de-paiement/repartition-du-chiffre-affaire-par-moyen-de-paiement.component';
import { ApiService } from '../../../service/api/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ 
     ChiffreAffaireParMoyenDePaiementComponent, 
     RepartitionDuChiffreAffaireParMoyenDePaiementComponent,
     EvolutionDuChiffreAffaireComponent,
     CommonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  api = inject(ApiService);
  
  les_pv_caisses :any[]=[];
  
  ngOnInit(): void {
    // this.les_pv_caisses = this.api.les_pv_caisses
    console.log("les_pv_caisses dashboard = ", this.les_pv_caisses)
  }
  filtre_change($event: any) {
  }
}
