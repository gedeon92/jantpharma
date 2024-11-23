import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../service/api/api.service';
import { SioService } from '../../../service/sio/sio.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  // constructor(public api: ApiService) {
  constructor(public api: ApiService, public sio: SioService) {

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
  }

}
