import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { ListTransactionCompteComponent } from '../list-transaction-compte/list-transaction-compte.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-list-compte',
  templateUrl: './list-compte.component.html',
  styleUrl: './list-compte.component.scss'
})
export class ListCompteComponent implements OnInit {

  constructor(public api: ApiService , private modalService : NgbModal) {

  }

  ngOnInit(): void {
    this.get_compte()
  }
  loading_get_transaction_compte: boolean = false
  les_comptes: any[] = []

  get_compte() {
    this.loading_get_transaction_compte = true;
    this.api.taf_post("facturation_client_compte/get", { "fc.id_entreprise": this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_comptes = reponse.data
        console.log("Opération effectuée avec succés sur la table transaction_compte. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table transaction_compte a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_transaction_compte = false;
    }, (error: any) => {
      this.loading_get_transaction_compte = false;
    })
  }
  openModal_list_transaction_client(one_facturation_client: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(ListTransactionCompteComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.id_compte = one_facturation_client.id_compte
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
      } else {

      }
    })
  }

}
