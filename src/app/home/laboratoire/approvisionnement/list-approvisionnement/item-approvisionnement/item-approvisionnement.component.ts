import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ListApprovisionnementComponent } from '../list-approvisionnement.component';
import { LaboratoireService } from '../../../../../service/laboratoire/laboratoire.service';

@Component({
  selector: 'app-item-approvisionnement',
  templateUrl: './item-approvisionnement.component.html',
  styleUrls: ['./item-approvisionnement.component.css']
})
export class ItemApprovisionnementComponent {
@Input()
  one_approvisionnement: any = undefined
  loading_delete_approvisionnement = false

  @Output()
  on_click = new EventEmitter()
  on_click_edit(one_approvisionnement: any) {
    this.on_click.emit(one_approvisionnement)
  }
  constructor(public api: LaboratoireService, public liste: ListApprovisionnementComponent) {

  }

  delete_approvisionnement(one_approvisionnement: any) {
    this.loading_delete_approvisionnement = true;
    this.api.taf_post("approvisionnement/delete", one_approvisionnement, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table approvisionnement . Réponse = ", reponse)
        alert("Opération effectuée avec succés")
        this.liste.get_approvisionnement()
      } else {
        console.log("L'opération sur la table approvisionnement  a échoué. Réponse = ", reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_approvisionnement = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_approvisionnement = false;
      })
  }
}
  

