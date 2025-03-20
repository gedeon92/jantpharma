import { Component } from '@angular/core';
  import { ApiService } from '../../../service/api/api.service';
  import { AddDetailLivraisonComponent } from '../add-detail-livraison/add-detail-livraison.component';
  import { EditDetailLivraisonComponent } from '../edit-detail-livraison/edit-detail-livraison.component';
  import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-list-detail-livraison',
    standalone: true, // Composant autonome
    imports: [AddDetailLivraisonComponent,EditDetailLivraisonComponent], // Dépendances importées
    templateUrl: './list-detail-livraison.component.html',
    styleUrls: ['./list-detail-livraison.component.scss']
  })
  export class ListDetailLivraisonComponent {
    loading_get_detail_livraison = false
    les_detail_livraisons: any[] = []
    selected_detail_livraison: any = undefined
    detail_livraison_to_edit: any = undefined
    loading_delete_detail_livraison = false
    constructor(public api: ApiService,private modalService: NgbModal) {
  
    }
    ngOnInit(): void {
      this.get_detail_livraison()
    }
    get_detail_livraison() {
      this.loading_get_detail_livraison = true;
      this.api.taf_post("detail_livraison/get", {}, (reponse: any) => {
        if (reponse.status) {
          this.les_detail_livraisons = reponse.data
          console.log("Opération effectuée avec succés sur la table detail_livraison. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table detail_livraison a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_detail_livraison = false;
      }, (error: any) => {
        this.loading_get_detail_livraison = false;
      })
    }
  
    voir_plus(one_detail_livraison: any) {
      this.selected_detail_livraison = one_detail_livraison
    }
    on_click_edit(one_detail_livraison: any) {
      this.detail_livraison_to_edit = one_detail_livraison
    }
    on_close_modal_edit(){
      this.detail_livraison_to_edit=undefined
    }
    delete_detail_livraison (detail_livraison : any){
      this.loading_delete_detail_livraison = true;
      this.api.taf_post("detail_livraison/delete", detail_livraison,(reponse: any)=>{
        //when success
        if(reponse.status){
          console.log("Opération effectuée avec succés sur la table detail_livraison . Réponse = ",reponse)
          this.get_detail_livraison()
          this.api.Swal_success("Opération éffectuée avec succés")
        }else{
          console.log("L'opération sur la table detail_livraison  a échoué. Réponse = ",reponse)
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_delete_detail_livraison = false;
      },
      (error: any)=>{
        //when error
        console.log("Erreur inconnue! ",error)
        this.loading_delete_detail_livraison = false;
      })
    }
    openModal_add_detail_livraison() {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(AddDetailLivraisonComponent, { ...options, backdrop: 'static' })
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_detail_livraison()
        } else {

        }
      })
    }
    openModal_edit_detail_livraison(one_detail_livraison: any) {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(EditDetailLivraisonComponent, { ...options, backdrop: 'static', })
      modalRef.componentInstance.detail_livraison_to_edit = one_detail_livraison;
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_detail_livraison()
        } else {

        }
      })
    }
  }