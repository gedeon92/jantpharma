import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AddLivraisonComponent } from '../add-livraison/add-livraison.component';
import { EditLivraisonComponent } from '../edit-livraison/edit-livraison.component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { DetailsCommandeComponent } from '../../commande/details-commande/details-commande.component';
import { NgFor, NgIf } from '@angular/common';
import { BonDeLivraisonComponent } from '../../commande/bon-de-livraison/bon-de-livraison.component';
import { NgxPrintService, PrintOptions } from 'ngx-print';
@Component({
  selector: 'app-list-livraison',
  standalone: true, // Composant autonome
  imports: [NgFor, NgIf, BonDeLivraisonComponent], // Dépendances importées
  templateUrl: './list-livraison.component.html',
  styleUrls: ['./list-livraison.component.scss']
})
export class ListLivraisonComponent implements OnChanges, OnInit {
  loading_get_livraison = false
  les_livraisons: any[] = []
  selected_livraison: any = undefined
  livraison_to_edit: any = undefined
  loading_delete_livraison = false
  @Input() selected_commande: any;
  sans_cadre: boolean = false
  sans_prix: boolean = false
  constructor(public api: LaboratoireService, public activeModal: NgbActiveModal, private printService: NgxPrintService, private modalService: NgbModal) {

  }
  ngOnChanges(changes: any): void {
    console.warn('changes', changes)
    if (changes.selected_commande.currentValue) {
      this.selected_commande = changes.selected_commande.currentValue;
    }
  }
  ngOnInit(): void {
    this.get_livraison();
  }


  get_livraison() {
    this.loading_get_livraison = true;
    this.api.taf_post("livraison/get", { id_commande: this.selected_commande.id_commande }, (reponse: any) => {
      if (reponse.status) {
        this.les_livraisons = reponse.data.reduce((cumul: any, actu: any) => {
          let copy = Object.assign({}, actu);
          let is_index = cumul.findIndex((one: any) => one.id_livraison == actu.id_livraison);
          if (is_index !== -1) {
            cumul[is_index].les_details.push(copy)
          } else {
            copy.les_details = [actu];
            cumul.push(copy)
          }
          return cumul
        }, []);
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
    if (this.selected_commande.les_details.every((one_detail:any)=>one_detail.quantite==one_detail.quantite_livree)) {
      this.api.Swal_info("Cette commande a été entièrement livrrée");
      return;
    }
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddLivraisonComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.selected_commande = this.selected_commande;
    this.activeModal.close()
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_livraison()
      } else {
      }
      const modalRef = this.modalService.open(DetailsCommandeComponent, { ...options, backdrop: 'static' })
      modalRef.componentInstance.selected_commande = this.selected_commande;
      // this.activeModal.close()
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_livraison()
          this.selected_commande = result.selected_commande;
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

  // print
  async print_bon_de_livraison(sans_cadre: boolean, one_commande: any, sans_prix: boolean) {
    this.sans_cadre = sans_cadre || false
    this.sans_prix = sans_prix || false
    // this.selected_commande = Object.assign({},one_commande)
    one_commande.selected_commande.type = 'bon_de_livraison';
    this.selected_livraison = Object.assign({}, one_commande);
    console.log("selected_commande= ", this.selected_livraison)
    setTimeout(() => {
      const customPrintOptions: PrintOptions = new PrintOptions({
        printSectionId: 'bon_de_livraison',
        useExistingCss: true,
        openNewTab: false,
        printTitle: "Bon_de_livraison_" + one_commande.selected_commande.id_commande.toString().padStart(4, '0')
      });
      this.printService.print(customPrintOptions);
    }, 300);
  }
}
