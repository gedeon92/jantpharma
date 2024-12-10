import { Component } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DetailsFacturationAssuranceComponent } from '../details-facturation-assurance/details-facturation-assurance.component';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-list-facturation-assurance',
  templateUrl: './list-facturation-assurance.component.html',
  styleUrls: ['./list-facturation-assurance.component.scss']
})
export class ListFacturationAssuranceComponent {
  loading_get_facturation_assurance = false
  les_facturation_assurances: any[] = []
  selected_facturation_assurance: any = undefined
  facturation_assurance_to_edit: any = undefined
  loading_delete_facturation_assurance = false
  constructor(public api: ApiService, private modalService: NgbModal ,public router: Router,private location:Location) {

  }
  ngOnInit(): void {
    this.get_facturation_assurance()
  }
  get_facturation_assurance() {
    this.loading_get_facturation_assurance = true;
    this.api.taf_post("facturation_assurance/get", {id_entreprise:this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_facturation_assurances = reponse.data
        console.log("Opération effectuée avec succés sur la table facturation_assurance. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_assurance a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_facturation_assurance = false;
    }, (error: any) => {
      this.loading_get_facturation_assurance = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_facturation_assurances.unshift(event.facturation_assurance)
    } else {

    }
  }
  after_edit(params: any) {
    this.les_facturation_assurances[this.les_facturation_assurances.indexOf(this.facturation_assurance_to_edit)] = params.new_data
  }
  voir_plus(one_facturation_assurance: any) {
    this.selected_facturation_assurance = one_facturation_assurance
  }
  on_click_edit(one_facturation_assurance: any) {
    this.facturation_assurance_to_edit = one_facturation_assurance
  }
  on_close_modal_edit() {
    this.facturation_assurance_to_edit = undefined
  }
  delete_facturation_assurance(facturation_assurance: any) {
    this.loading_delete_facturation_assurance = true;
    this.api.taf_post("facturation_assurance/delete", facturation_assurance, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table facturation_assurance . Réponse = ", reponse)
        this.get_facturation_assurance()
        alert("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table facturation_assurance  a échoué. Réponse = ", reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_facturation_assurance = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_facturation_assurance = false;
      })
  }

  openModal_assurance_details(selected_client:any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailsFacturationAssuranceComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.selected_client = selected_client;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
      } else {
      }
    })
  }

  goBack() {
    this.location.back();
  }
}
