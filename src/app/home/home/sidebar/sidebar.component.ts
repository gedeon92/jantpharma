import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import { SioService } from '../../../service/sio/sio.service';
import { NotificationService } from '../../../service/notification/notification.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  // constructor(public api: ApiService) {
  constructor(public api: ApiService, public sio: SioService, private not: NotificationService ,private router: Router, private route: ActivatedRoute) {

  }
  ngOnInit(): void {
    this.sio.on_update((data: any) => {
      this.api.les_utilisateurs = data.map((un_utilisateur: any) => {
        un_utilisateur.data = JSON.parse(un_utilisateur.data)
        if (un_utilisateur.data.user) {
          un_utilisateur.token_decoded = this.api.decode_token(un_utilisateur.token)
          un_utilisateur.titre = (un_utilisateur?.data?.user?.prenom ? (un_utilisateur?.data?.user?.prenom) : "") + (un_utilisateur?.data?.user?.nom ? (" " + un_utilisateur?.data?.user?.nom) : "")
        } else {
          un_utilisateur.titre = "Inconnu"
        }
        return un_utilisateur
      })
    });

    // afficher une notification apres ajout ou modification de commande
    this.sio.on_change("after_add_commande", "after_edit_commande", (data: any) => {
      this.not.showNotification("Vente", "Du nouveau dans les ventes")
    });
    // afficher une notification apres ajout ou modification de livraison
    this.sio.on_change("after_add_livraison", "after_edit_livraison", (data: any) => {
      this.not.showNotification("Livraison", "Du nouveau dans les livraisons")
    });
    // les rappels cron
    this.sio.on_change("cron", "cron", (data: any) => {
      this.not.showNotification((data.data.titre||'Rappel'),(data.data.description||'Cliquez pour en savoir plus'))
    });
  }
}
