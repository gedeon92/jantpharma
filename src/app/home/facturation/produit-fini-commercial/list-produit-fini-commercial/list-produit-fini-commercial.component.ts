import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddProduitFiniCommercialComponent } from '../add-produit-fini-commercial/add-produit-fini-commercial.component';
import { EditProduitFiniCommercialComponent } from '../edit-produit-fini-commercial/edit-produit-fini-commercial.component';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-list-produit-fini-commercial',
  templateUrl: './list-produit-fini-commercial.component.html',
  styleUrls: ['./list-produit-fini-commercial.component.scss']
})
export class ListProduitFiniCommercialComponent {
  loading_get_produit_fini_commercial = false
  les_produit_fini_commercials: any[] = []
  list: any[] = []
  selected_produit_fini_commercial: any = undefined
  produit_fini_commercial_to_edit: any = undefined
  loading_delete_produit_fini_commercial = false
  filter: any = {
    text: "",
    status: "1",
    id_produit_fini: ""
  }

  p: number = 1;
  les_produit_finis: any[] = []
  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_produit_fini_commercial()
  }
  get_produit_fini_commercial() {
    this.loading_get_produit_fini_commercial = true;
    this.api.taf_post("facturation_produit_fini_commercial/get", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_produit_fini_commercials = reponse.data.les_facturation_produit_fini_commercials
        this.les_produit_finis = reponse.data.les_facturation_produit_finis
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table produit_fini_commercial. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table produit_fini_commercial a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_produit_fini_commercial = false;
    }, (error: any) => {
      this.loading_get_produit_fini_commercial = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_produit_fini_commercials.unshift(event.produit_fini_commercial)
    } else {

    }
  }
  after_edit() {
    this.get_produit_fini_commercial()
  }
  openModal_add_privilege() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddProduitFiniCommercialComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_produit_fini_commercial()
      } else {

      }
    })
  }
  openModal_edit_privilege(one_privilege: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditProduitFiniCommercialComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.produit_fini_commercial_to_edit = one_privilege;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_produit_fini_commercial()
      } else {

      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_produit_fini_commercials.filter((one_privilege: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_privilege).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let status = this.filter.status == "" || one_privilege.status == this.filter.status
      let id_produit_fini = this.filter.id_produit_fini == "" || one_privilege.id_produit_fini == this.filter.id_produit_fini
      return text && status && id_produit_fini
    })
  }
}
