import { Component } from '@angular/core';
import { AddControleComponent } from '../add-controle/add-controle.component';
import { EditControleComponent } from '../edit-controle/edit-controle.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { DetailControleComponent } from '../detail-controle/detail-controle.component';
import moment from 'moment';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,RouterLink,NgxPaginationModule],
  selector: 'app-list-controle',
  templateUrl: './list-controle.component.html',
  styleUrl: './list-controle.component.scss'
})
export class ListControleComponent {
  loading_get_facturation_controle = false
  les_facturation_controles: any[] = []
  list: any[] = []
  filter: any = {
    text: "",
  }
  p: number = 1;
  constructor(public api: LaboratoireService,public api1:ApiService, private modalService: NgbModal) { }
  ngOnInit(): void {
    this.get_facturation_controle()
  }
  get_facturation_controle() {
    this.loading_get_facturation_controle = true;
    this.api.taf_post("facturation_controle/get", {id_entreprise:this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_facturation_controles = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table facturation_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table facturation_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_facturation_controle = false;
    }, (error: any) => {
      this.loading_get_facturation_controle = false;
    })
  }
  openModal_add_facturation_controle() {
    if (this.list.filter((one:any)=>one.etat==0)[0]) {
      this.api.Swal_info('Veuillez clôturer le dernier inventaire');
      return;
    }
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddControleComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.min_date =  moment(this.api1.format_date(this.les_facturation_controles[0]?.date).jma3).add(1,'d').format('YYYY-MM-DD') ;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // console.warn("result",result);
        this.get_facturation_controle();
      } else {
      }
    })
  }
  openModal_edit_facturation_controle(one_facturation_controle: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditControleComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.facturation_controle_to_edit = one_facturation_controle;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_facturation_controle()
      } else {

      }
    })
  }
  openModal_detail_facturation_controle(one_facturation_controle: any) {
    alert("hello")
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailControleComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_facturation_controle = one_facturation_controle;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_facturation_controle()
      } else {
      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_facturation_controles.filter((one_facturation_controle: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_facturation_controle).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }

}
