import { Component } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-caisse-depense',
  templateUrl: './list-caisse-depense.component.html',
  styleUrls: ['./list-caisse-depense.component.scss']
})
export class ListCaisseDepenseComponent {
  loading_get_caisse_depense = false
  les_caisse_depenses: any[] = []
  selected_caisse_depense: any = undefined
  caisse_depense_to_edit: any = undefined
  loading_delete_caisse_depense = false
  constructor(public api: ApiService,) {

  }
  ngOnInit(): void {
    this.get_caisse_depense()
  }
  get_caisse_depense() {
    this.loading_get_caisse_depense = true;
    this.api.taf_post("caisse_depense/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_caisse_depenses = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_depense. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_depense a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_caisse_depense = false;
    }, (error: any) => {
      this.loading_get_caisse_depense = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_caisse_depenses.unshift(event.caisse_depense)
    } else {

    }
  }
  after_edit(params: any) {
    this.les_caisse_depenses[this.les_caisse_depenses.indexOf(this.caisse_depense_to_edit)] = params.new_data
  }
  voir_plus(one_caisse_depense: any) {
    this.selected_caisse_depense = one_caisse_depense
  }
  on_click_edit(one_caisse_depense: any) {
    this.caisse_depense_to_edit = one_caisse_depense
  }
  on_close_modal_edit() {
    this.caisse_depense_to_edit = undefined
  }
  delete_caisse_depense(caisse_depense: any) {
    this.loading_delete_caisse_depense = true;
    this.api.taf_post("caisse_depense/delete", caisse_depense, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_depense . Réponse = ", reponse)
        this.get_caisse_depense()
        alert("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table caisse_depense  a échoué. Réponse = ", reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_caisse_depense = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_caisse_depense = false;
      })
  }
}
