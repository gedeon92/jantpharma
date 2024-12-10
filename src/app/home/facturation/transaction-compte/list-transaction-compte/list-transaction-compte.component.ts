import { Component, Input } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { AddTransactionCompteComponent } from '../add-transaction-compte/add-transaction-compte.component';
import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
@Component({
  selector: 'app-list-transaction-compte',
  templateUrl: './list-transaction-compte.component.html',
  styleUrls: ['./list-transaction-compte.component.scss']
})
export class ListTransactionCompteComponent {
  @Input()
  data: any
  list: any[] = []
  loading_get_transaction_compte = false
  les_transaction_comptes: any[] = []
  selected_transaction_compte: any = undefined
  transaction_compte_to_edit: any = undefined
  loading_delete_transaction_compte = false
  private modalStack: NgbModalRef[] = [];
  compte = {
    total_depot: 0,
    total_retrait: 0,
    total_payes: 0,
    solde: 0
  }
  filter: any = {
    date_debut: this.api.format_current_date().jma3,
    date_fin: this.api.format_current_date().jma3,
    section: "",
    date_period_choice: 3

  }
  constructor(public api: ApiService, private modalService: NgbModal, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_transaction_compte()
  }
  get_transaction_compte() {
    this.loading_get_transaction_compte = true;
    this.api.taf_post("transaction_compte/get", { id_compte: this.data.id_compte }, (reponse: any) => {
      if (reponse.status) {
        this.les_transaction_comptes = reponse.data?.map((one: any) => {
          one.titre = ""
          if (one.type == "depot" || one.type == "retrait") {
            one.titre = one.type == "depot"
              ? "Dépôt (" + (one.libelle || "") + ")"
              : "Retrait (" + (one.libelle || "") + ")"
          }
          one.signe = one.type == "depot"
            ? "+"
            : "-"
          return one
        })
        console.log("compte", this.compte)
        console.log("Opération effectuée avec succés sur la table transaction_compte. Réponse= ", reponse);
        this.filter_change()
      } else {
        console.log("L'opération sur la table transaction_compte a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_transaction_compte = false;
    }, (error: any) => {
      this.loading_get_transaction_compte = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_transaction_comptes.unshift(event.transaction_compte)
    } else {

    }
  }
  after_edit(params: any) {
    this.les_transaction_comptes[this.les_transaction_comptes.indexOf(this.transaction_compte_to_edit)] = params.new_data
  }
  voir_plus(one_transaction_compte: any) {
    this.selected_transaction_compte = one_transaction_compte
  }
  on_click_edit(one_transaction_compte: any) {
    this.transaction_compte_to_edit = one_transaction_compte
  }
  on_close_modal_edit() {
    this.transaction_compte_to_edit = undefined
  }
  delete_transaction_compte(transaction_compte: any) {
    this.loading_delete_transaction_compte = true;
    this.api.taf_post("transaction_compte/delete", transaction_compte, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table transaction_compte . Réponse = ", reponse)
        this.get_transaction_compte()
        alert("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table transaction_compte  a échoué. Réponse = ", reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_transaction_compte = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_transaction_compte = false;
      })
  }


  openModal_add_transaction_compte() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }

    // Ouvrir le nouveau modal
    const newModal = this.modalService.open(AddTransactionCompteComponent, options);
    newModal.componentInstance.id_compte = this.data.id_compte;
     // Fermer le modal actif s'il existe
     if (this.activeModal) {
      this.activeModal.close();
    }
    newModal.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_transaction_compte()
      } else {

      }
      let options2: any = {
        centered: true,
        scrollable: true,
        size: "xl"//'sm' | 'lg' | 'xl' | string
      }
      const modalRef = this.modalService.open(ListTransactionCompteComponent, { ...options2, backdrop: 'static' })
      modalRef.componentInstance.data = this.data;
      modalRef.result.then((result: any) => {
        console.log('Modal closed with:', result);
        if (result?.status) {
          this.get_transaction_compte()
        } else {

        }
      })
    })
  }

  section_change(type: string) {
    this.filter.section = type;
    this.list = this.les_transaction_comptes.filter((one: any) => {
      switch (this.filter.section) {
        case "depot":
          return one.type === 'depot'
        case "retrait":
          return one.type === 'retrait' || one.type.includes('Paiement')
        default:
          return true
      }
    });
    this.filter_change()
    // console.log("filtered liste= ", this.list);
  }

  filter_change() {
    // let today = moment();
    // let date_debut, date_fin;
    // switch (this.filter.date_period_choice) {
    //   case 1: // Today
    //     date_debut = this.api.format_current_date().jma3
    //     date_fin = this.api.format_current_date().jma3
    //     break;
    //   case 2: // This week
    //     date_debut = moment(this.api.format_current_date().jma3).subtract(1,'w')
    //     date_fin = this.api.format_current_date().jma3
    //     break;
    //   case 3: // This month
    //     date_debut = moment(this.api.format_current_date().jma3).subtract(1,'M')
    //     date_fin = this.api.format_current_date().jma3
    //     break;
    //   case 4: // Custom dates
    //     date_debut = ""
    //     date_fin = ""
    //     break;
    //   default:
    //     date_debut = ""
    //     date_fin = ""
    // }
    this.list = this.les_transaction_comptes;
    // this.list = this.les_transaction_comptes.filter((one_transaction: any) => {
    //   let is_within_date_range = true;
    //   if (date_debut) {
    //     is_within_date_range = moment(one_transaction.date_insertion).isSameOrAfter(date_debut, 'day');
    //   }
    //   if (date_fin) {
    //     is_within_date_range = is_within_date_range && moment(one_transaction.date_insertion).isSameOrBefore(date_fin, 'day');
    //   }
    //   let date_debut_f = !this.filter.date_debut || moment(one_transaction.date_insertion).isSameOrAfter(this.filter.date_debut, 'day');
    //   let date_fin_f = !this.filter.date_fin || moment(one_transaction.date_insertion).isSameOrBefore(this.filter.date_fin, 'day');
    //   let matches_section = true;
    //   if (this.filter.section) {
    //     switch (this.filter.section) {
    //       case 'depot':
    //         matches_section = one_transaction.type === 'depot';
    //         break;
    //       case 'retrait':
    //         matches_section = one_transaction.type === 'retrait' || one_transaction.type.includes('Paiement');
    //         break;
    //       default:
    //         matches_section = true;
    //     }
    //   }
    //   return is_within_date_range && matches_section && date_debut_f && date_fin_f
    // });
    this.compte = {
      total_depot: 0,
      total_retrait: 0,
      total_payes: 0,
      solde: 0
    };

    this.list = this.list.map((one: any) => {
      const montant = Number(one.montant);

      if (one.type === "depot") {
        this.compte.total_depot += montant;
      } else if (one.type === "retrait") {
        this.compte.total_retrait += montant;
      } else {
        this.compte.total_payes += montant;
      }

      return one;
    });
    // this.compte.solde = this.compte.total_depot - this.compte.total_payes - this.compte.total_retrait;
    this.compte.solde = this.compte.total_depot - this.data.montant_total_commande;

    console.log("filtered list = ", this.list);
    console.log("compte details = ", this.compte); // Pour vérifier le calcul final
  }

}
