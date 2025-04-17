import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-entree-sortie',
  templateUrl: './list-entree-sortie.component.html',
  styleUrl: './list-entree-sortie.component.scss'
})
export class ListEntreeSortieComponent {
  loading_get_facturation_transfert = false
  les_facturation_transferts: any[] = []
  list: any[] = []
  filter: any = {
    text: "",
  }
  p: number = 1;
  constructor(public api: ApiService, private modalService: NgbModal) { }
  ngOnInit(): void {
    this.get_facturation_transfert()
  }
  get_facturation_transfert() {
    this.loading_get_facturation_transfert = true;
    this.api.taf_post("entree_sortie_stock/get_with_details", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_facturation_transferts = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table facturation_transfert. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_transfert a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_facturation_transfert = false;
    }, (error: any) => {
      this.loading_get_facturation_transfert = false;
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_facturation_transferts.filter((one_facturation_transfert: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_facturation_transfert).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }

}
