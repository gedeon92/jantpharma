import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../service/api/api.service';
import { SioService } from '../../service/sio/sio.service';
import { NotificationService } from '../../service/notification/notification.service';
declare function initialize(): any;
@Component({
  selector: 'app-home',
  // standalone: false,
  // imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor(public api: ApiService, private sio: SioService, private not: NotificationService) {
  }
  ngOnInit(): void {
    let id_utilisateur = this.api.token.user_connected.id_utilisateur
    this.get_utilisateur({
      id_utilisateur: id_utilisateur
    })
    // afficher une notification apres ajout ou modification de commande
    this.sio.on_change("after_add_commande", "after_edit_commande", (data: any) => {
      this.not.showNotification("Vente", "Du nouveau dans les ventes")
    });
    // afficher une notification apres ajout ou modification de livraison
    this.sio.on_change("after_add_livraison", "after_edit_livraison", (data: any) => {
      this.not.showNotification("Livraison", "Du nouveau dans les livraisons")
    });
  }
  get_utilisateur(params: any) {
    console.log("parms= ", params)
    this.api.loading_get_utilisateur = true;
    this.api.taf_post("utilisateur/get2", params, (reponse: any) => {
      if (reponse.status) {
        this.api.infos = reponse.data
        let old_id_entreprise = (this.api.get_from_local_storage("old_id_entreprise")) || 0
        console.log("old_id_entreprise= ", old_id_entreprise)
        let old_entreprise_existe_index = this.api.infos.les_entreprises.findIndex((one: any) => +one.id_entreprise == +old_id_entreprise)
        console.log("old_entreprise_existe_index= ", old_entreprise_existe_index)
        if (old_entreprise_existe_index == -1) {
          old_entreprise_existe_index = 0
        }
        this.api.current_entreprise = this.api.infos.les_entreprises[old_entreprise_existe_index]
        console.log("this.api.current_entreprise= ", this.api.current_entreprise)
        this.api.custom_menu()
        setTimeout(() => {
          initialize()
        }, 1500);
        console.log("Opération effectuée avec succés sur la table utilisateur. Réponse= eeer", reponse);
      } else {
        console.log("L'opération sur la table utilisateur a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.api.loading_get_utilisateur = false;
    }, (error: any) => {
      this.api.loading_get_utilisateur = false;
    })
  }

}
