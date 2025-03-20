import { Component } from '@angular/core';
  import { ApiService } from '../../../service/api/api.service';
  import { AddDetailReceptionComponent } from '../add-detail-reception/add-detail-reception.component';
  import { EditDetailReceptionComponent } from '../edit-detail-reception/edit-detail-reception.component';
  import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-list-detail-reception',
    standalone: true, // Composant autonome
    imports: [AddDetailReceptionComponent,EditDetailReceptionComponent], // Dépendances importées
    templateUrl: './list-detail-reception.component.html',
    styleUrls: ['./list-detail-reception.component.scss']
  })
  export class ListDetailReceptionComponent {
    loading_get_detail_reception = false
    les_detail_receptions: any[] = []
    selected_detail_reception: any = undefined
    detail_reception_to_edit: any = undefined
    loading_delete_detail_reception = false
    constructor(public api: ApiService,private modalService: NgbModal) {
  
    }
    ngOnInit(): void {
      this.get_detail_reception()
    }
    get_detail_reception() {
      this.loading_get_detail_reception = true;
      this.api.taf_post("detail_reception/get", {}, (reponse: any) => {
        if (reponse.status) {
          this.les_detail_receptions = reponse.data
          console.log("Opération effectuée avec succés sur la table detail_reception. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table detail_reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_detail_reception = false;
      }, (error: any) => {
        this.loading_get_detail_reception = false;
      })
    }
  
    voir_plus(one_detail_reception: any) {
      this.selected_detail_reception = one_detail_reception
    }
    on_click_edit(one_detail_reception: any) {
      this.detail_reception_to_edit = one_detail_reception
    }
    on_close_modal_edit(){
      this.detail_reception_to_edit=undefined
    }
    delete_detail_reception (detail_reception : any){
      this.loading_delete_detail_reception = true;
      this.api.taf_post("detail_reception/delete", detail_reception,(reponse: any)=>{
        //when success
        if(reponse.status){
          console.log("Opération effectuée avec succés sur la table detail_reception . Réponse = ",reponse)
          this.get_detail_reception()
          this.api.Swal_success("Opération éffectuée avec succés")
        }else{
          console.log("L'opération sur la table detail_reception  a échoué. Réponse = ",reponse)
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_delete_detail_reception = false;
      },
      (error: any)=>{
        //when error
        console.log("Erreur inconnue! ",error)
        this.loading_delete_detail_reception = false;
      })
    }
    openModal_add_detail_reception() {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(AddDetailReceptionComponent, { ...options, backdrop: 'static' })
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_detail_reception()
        } else {

        }
      })
    }
    openModal_edit_detail_reception(one_detail_reception: any) {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(EditDetailReceptionComponent, { ...options, backdrop: 'static', })
      modalRef.componentInstance.detail_reception_to_edit = one_detail_reception;
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_detail_reception()
        } else {

        }
      })
    }
  }