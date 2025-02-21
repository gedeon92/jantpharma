import { Component } from '@angular/core';
import { EditTransfertComponent } from '../edit-transfert/edit-transfert.component';
import { AddTransfertComponent } from '../add-transfert/add-transfert.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-list-transfert',
  templateUrl: './list-transfert.component.html',
  styleUrl: './list-transfert.component.scss'
})
export class ListTransfertComponent {
  loading_get_centre_transfert = false
  les_centre_transferts: any[] = []
  list: any[] = []
  filter: any = {
    text: "",
  }
  p: number = 1;
  constructor(public api: ApiService, private modalService: NgbModal) { }
  ngOnInit(): void {
    this.get_centre_transfert()
  }
  get_centre_transfert() {
    this.loading_get_centre_transfert = true;
    this.api.taf_post("centre_transfert/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_centre_transferts = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table centre_transfert. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table centre_transfert a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_centre_transfert = false;
    }, (error: any) => {
      this.loading_get_centre_transfert = false;
    })
  }
  openModal_add_centre_transfert() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddTransfertComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_centre_transfert()
      } else {

      }
    })
  }
  openModal_edit_centre_transfert(one_centre_transfert: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditTransfertComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.centre_transfert_to_edit = one_centre_transfert;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_centre_transfert()
      } else {

      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_centre_transferts.filter((one_centre_transfert: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_centre_transfert).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }

}
