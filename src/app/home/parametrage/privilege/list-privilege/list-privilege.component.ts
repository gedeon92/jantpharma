import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { EditPrivilegeComponent } from '../edit-privilege/edit-privilege.component';
import { AddPrivilegeComponent } from '../add-privilege/add-privilege.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-list-privilege',
  templateUrl: './list-privilege.component.html',
  styleUrl: './list-privilege.component.scss'
})
export class ListPrivilegeComponent {
  loading_get_privilege = false
  les_privileges: any[] = [];
  list: any[] = [];
  selected_privilege: any = undefined
  filter: any = {
    text: "",
  }
  p: number = 1;

  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_privilege()
  }
  get_privilege() {
    this.loading_get_privilege = true;
    this.api.taf_post("privilege/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_privileges = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table privilege. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table privilege a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_privilege = false;
    }, (error: any) => {
      this.loading_get_privilege = false;
    })
  }
  openModal_add_privilege() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddPrivilegeComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_privilege()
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
    const modalRef = this.modalService.open(EditPrivilegeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.privilege_to_edit = one_privilege;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_privilege()
      } else {

      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_privileges.filter((one_privilege: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_privilege).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }
}
