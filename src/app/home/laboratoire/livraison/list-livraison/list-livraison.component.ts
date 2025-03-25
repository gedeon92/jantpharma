import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AddLivraisonComponent } from '../add-livraison/add-livraison.component';
import { EditLivraisonComponent } from '../edit-livraison/edit-livraison.component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { DetailsCommandeComponent } from '../../commande/details-commande/details-commande.component';
@Component({
  selector: 'app-list-livraison',
  standalone: true, // Composant autonome
  imports: [AddLivraisonComponent, EditLivraisonComponent], // Dépendances importées
  templateUrl: './list-livraison.component.html',
  styleUrls: ['./list-livraison.component.scss']
})
export class ListLivraisonComponent implements OnChanges, OnInit {
  loading_get_livraison = false
  les_livraisons: any[] = []
  selected_livraison: any = undefined
  livraison_to_edit: any = undefined
  loading_delete_livraison = false
  is_add_livraison_to_show=false;
  @Input() selected_commande:any;
  constructor(public api: LaboratoireService,public activeModal: NgbActiveModal, private modalService: NgbModal) {

  }
  ngOnChanges(changes: any): void {
    console.warn('changes',changes)
    if (changes.selected_commande.currentValue) {
      this.selected_commande=changes.selected_commande.currentValue;
    }
  }
  ngOnInit(): void {
    this.get_livraison();
  }


  get_livraison() {
    this.loading_get_livraison = true;
    this.api.taf_post("livraison/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_livraisons = reponse.data
        console.log("Opération effectuée avec succés sur la table livraison. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table livraison a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_livraison = false;
    }, (error: any) => {
      this.loading_get_livraison = false;
    })
  }

  voir_plus(one_livraison: any) {
    this.selected_livraison = one_livraison
  }
  on_click_edit(one_livraison: any) {
    this.livraison_to_edit = one_livraison
  }
  on_close_modal_edit() {
    this.livraison_to_edit = undefined
  }
  delete_livraison(livraison: any) {
    this.loading_delete_livraison = true;
    this.api.taf_post("livraison/delete", livraison, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table livraison . Réponse = ", reponse)
        this.get_livraison()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table livraison  a échoué. Réponse = ", reponse)
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_delete_livraison = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_livraison = false;
      })
  }
  openModal_add_livraison() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddLivraisonComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.selected_commande=this.selected_commande;
    this.activeModal.close()
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_livraison()
      } else {
      }
      this.selected_commande=result.data
      const modalRef = this.modalService.open(DetailsCommandeComponent, { ...options, backdrop: 'static' })
      modalRef.componentInstance.selected_commande=this.selected_commande;
      // this.activeModal.close()
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_livraison()
        } else {

        }
      })
    })
  }
  openModal_edit_livraison(one_livraison: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditLivraisonComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.livraison_to_edit = one_livraison;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_livraison()
      } else {

      }
    })
  }

  showAddLivraison(){
    this.is_add_livraison_to_show=true;
  }
}
