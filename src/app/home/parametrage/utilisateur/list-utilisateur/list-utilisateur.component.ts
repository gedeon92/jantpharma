import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddutilisateurComponent } from '../add-utilisateur/add-utilisateur.component';
import { EditutilisateurComponent } from '../edit-utilisateur/edit-utilisateur.component';
import { InviteUserComponent } from '../../../pointage/invite-user/invite-user.component';
@Component({
  selector: 'app-list-utilisateur',
  templateUrl: './list-utilisateur.component.html',
  styleUrls: ['./list-utilisateur.component.scss']
})
export class ListutilisateurComponent {
  loading_get_utilisateur = false
  list: any[] = [];
  selected_utilisateur: any = undefined
  filter: any = {
    text: "",
    id_privilege: ""
  }
  p: number = 1;
  details: any = {
    les_utilisateurs: [],
    les_privileges: []
  }

  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_utilisateur()
  }
  get_utilisateur() {
    this.loading_get_utilisateur = true;
    this.api.taf_post("utilisateur/get3", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.details = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table utilisateur. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table utilisateur a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_utilisateur = false;
    }, (error: any) => {
      this.loading_get_utilisateur = false;
    })
  }
  openModal_add_utilisateur() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddutilisateurComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_utilisateur()
      } else {

      }
    })
  }
  openModal_invite_utilisateur() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(InviteUserComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        // this.get_utilisateur()
      } else {

      }
    })
  }
  openModal_edit_utilisateur(one_utilisateur: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditutilisateurComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.utilisateur_to_edit = one_utilisateur;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_utilisateur()
      } else {

      }
    })
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.details.les_utilisateurs.filter((one_utilisateur: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_utilisateur).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_privilege = this.filter.id_privilege == "" || +one_utilisateur.id_privilege == +this.filter.id_privilege// text

      return text && id_privilege
    })
  }
}
