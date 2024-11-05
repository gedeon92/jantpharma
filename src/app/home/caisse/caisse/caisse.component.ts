import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './caisse.component.html',
  styleUrls: ['./caisse.component.scss']
})
export class CaisseComponent {
  menu:any={
    titre:"Menu",
    items:[
      {libelle:"CaisseCaisse",path:"/caisse/caisse_caisse"},
{libelle:"CaisseSession",path:"/caisse/caisse_session"}
    ]
  }
}
