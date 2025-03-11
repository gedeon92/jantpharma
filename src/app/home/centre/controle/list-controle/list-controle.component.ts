import { Component } from '@angular/core';
import { AddControleComponent } from '../add-controle/add-controle.component';
import { EditControleComponent } from '../edit-controle/edit-controle.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';
import { DetailControleComponent } from '../detail-controle/detail-controle.component';
import moment from 'moment';

@Component({
  selector: 'app-list-controle',
  templateUrl: './list-controle.component.html',
  styleUrl: './list-controle.component.scss'
})
export class ListControleComponent {
  loading_get_centre_controle = false
  les_centre_controles: any[] = []
  list: any[] = []
  filter: any = {
    text: "",
  }
  p: number = 1;
  constructor(public api: ApiService, private modalService: NgbModal) { }
  ngOnInit(): void {
    this.get_centre_controle()
  }
  get_centre_controle() {
    this.loading_get_centre_controle = true;
    this.api.taf_post("centre_controle/get", {id_entreprise:this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_centre_controles = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table centre_controle. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table centre_controle a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_centre_controle = false;
    }, (error: any) => {
      this.loading_get_centre_controle = false;
    })
  }
  openModal_add_centre_controle() {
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
    modalRef.componentInstance.min_date =  moment(this.api.format_date(this.les_centre_controles[0]?.date).jma3).add(1,'d').format('YYYY-MM-DD') ;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_centre_controle();
      } else {
      }
      // this.get_centre_controle();
    })
  }
  openModal_edit_centre_controle(one_centre_controle: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditControleComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.centre_controle_to_edit = one_centre_controle;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_centre_controle()
      } else {

      }
    })
  }
  openModal_detail_centre_controle(one_centre_controle: any) {
    alert("hello")
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(DetailControleComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.one_centre_controle = one_centre_controle;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_centre_controle()
      } else {
      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_centre_controles.filter((one_centre_controle: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_centre_controle).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }

}
