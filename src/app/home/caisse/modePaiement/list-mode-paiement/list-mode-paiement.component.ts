import { Component } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddModePaiementComponent } from '../add-mode-paiement/add-mode-paiement.component';
import { EditModePaiementComponent } from '../edit-mode-paiement/edit-mode-paiement.component';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-list-mode-paiement',
  standalone: true,
  imports: [NgxPaginationModule, FormsModule],
  templateUrl: './list-mode-paiement.component.html',
  styleUrl: './list-mode-paiement.component.scss'
})
export class ListModePaiementComponent {
  loading_get_caisse_espece = false
  list: any[] = [];
  les_types_especes : any[] = []
  filter: any = {
    text: "",
    id_type_espece: ""
  }
  p: number = 1;

  details: any = {
    les_especes: [],
    les_types_especes: [],
  }
  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_caisse_espece(this.api.current_entreprise.id_entreprise)
  }
  get_caisse_espece(id_entreprise : any) {
    this.loading_get_caisse_espece = true;
    this.api.taf_post("caisse_espece/get", {id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.details = reponse.data;
        this.les_types_especes = reponse.les_types_especes
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table caisse_espece. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_espece a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_caisse_espece = false;
    }, (error: any) => {
      this.loading_get_caisse_espece = false;
    })
  }
  openModal_add_caisse_espece() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddModePaiementComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_espece(this.api.current_entreprise.id_entreprise)
      } else {

      }
    })
  }
  openModal_edit_caisse_espece(one_caisse_espece: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditModePaiementComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.caisse_espece_to_edit = one_caisse_espece;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_espece(this.api.current_entreprise.id_entreprise)
      } else {

      }
    })
  }

  filter_change() {
    // console.log("filter= ", this.filter)
    this.list = this.details.filter((one_caisse_espece: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_caisse_espece).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let id_type_espece = this.filter.id_type_espece == "" || one_caisse_espece.id_type_espece == this.filter.id_type_espece
      return text && id_type_espece
    })
  }
}
