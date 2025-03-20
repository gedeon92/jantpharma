import { Component } from '@angular/core';
  import { ApiService } from '../../../service/api/api.service';
  import { AddReceptionComponent } from '../add-reception/add-reception.component';
  import { EditReceptionComponent } from '../edit-reception/edit-reception.component';
  import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-list-reception',
    standalone: true, // Composant autonome
    imports: [AddReceptionComponent,EditReceptionComponent], // Dépendances importées
    templateUrl: './list-reception.component.html',
    styleUrls: ['./list-reception.component.scss']
  })
  export class ListReceptionComponent {
    loading_get_reception = false
    les_receptions: any[] = []
    selected_reception: any = undefined
    reception_to_edit: any = undefined
    loading_delete_reception = false
    constructor(public api: ApiService,private modalService: NgbModal) {
  
    }
    ngOnInit(): void {
      this.get_reception()
    }
    get_reception() {
      this.loading_get_reception = true;
      this.api.taf_post("reception/get", {}, (reponse: any) => {
        if (reponse.status) {
          this.les_receptions = reponse.data
          console.log("Opération effectuée avec succés sur la table reception. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table reception a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_reception = false;
      }, (error: any) => {
        this.loading_get_reception = false;
      })
    }
  
    voir_plus(one_reception: any) {
      this.selected_reception = one_reception
    }
    on_click_edit(one_reception: any) {
      this.reception_to_edit = one_reception
    }
    on_close_modal_edit(){
      this.reception_to_edit=undefined
    }
    delete_reception (reception : any){
      this.loading_delete_reception = true;
      this.api.taf_post("reception/delete", reception,(reponse: any)=>{
        //when success
        if(reponse.status){
          console.log("Opération effectuée avec succés sur la table reception . Réponse = ",reponse)
          this.get_reception()
          this.api.Swal_success("Opération éffectuée avec succés")
        }else{
          console.log("L'opération sur la table reception  a échoué. Réponse = ",reponse)
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_delete_reception = false;
      },
      (error: any)=>{
        //when error
        console.log("Erreur inconnue! ",error)
        this.loading_delete_reception = false;
      })
    }
    openModal_add_reception() {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(AddReceptionComponent, { ...options, backdrop: 'static' })
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_reception()
        } else {

        }
      })
    }
    openModal_edit_reception(one_reception: any) {
      let options: any = {
        centered: true,
        scrollable: true,
        size: "lg"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(EditReceptionComponent, { ...options, backdrop: 'static', })
      modalRef.componentInstance.reception_to_edit = one_reception;
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_reception()
        } else {

        }
      })
    }
  }