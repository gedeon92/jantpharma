import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import { SioService } from '../../../service/sio/sio.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  constructor(public api: ApiService) {
  // constructor(public api: ApiService,public sio:SioService) {

  }
  ngOnInit(): void {
    // this.sio.on_update((data: any) => {
    //   //console.log('on_change(after_add_commande,after_edit_une_commande ', data)
    //   this.api.les_utilisateurs = data.map((un_utilisateur: any) => {
    //     un_utilisateur.icone = "bx-user"
    //     if (un_utilisateur.token) {
    //       un_utilisateur.token_decoded = this.api.decode_token(un_utilisateur.token)
    //       un_utilisateur.titre = un_utilisateur?.token_decoded?.user_connected?.prenom + " " + un_utilisateur?.token_decoded?.user_connected?.nom
    //     } else {
    //       un_utilisateur.titre = "Inconnu"
    //     }
    //     return un_utilisateur
    //   })
    //   // console.log("les_utilisateurs = ", this.api.les_utilisateurs)
    // });
  }
  
}
