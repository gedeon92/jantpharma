import { Component, ViewChild } from '@angular/core';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { EditChequeComponent } from '../edit-cheque/edit-cheque.component';
import * as XLSX from 'xlsx';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddChequeComponent } from '../add-cheque/add-cheque.component';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-list-cheque',
  standalone: true,
  imports: [FormsModule, CommonModule,NgxPaginationModule],
  templateUrl: './list-cheque.component.html',
  styleUrl: './list-cheque.component.scss'
})
export class ListChequeComponent {
  loading_get_cheque = false
  p=1
  filter: any = { text: "" }
  selection: any = {
    active: "1",
    default_active: "1",
    disable: false,
    loading: false,
    les_cheques: [],
    les_categories: [
      {
        id: "1",
        titre: "Echus Aujourd'hui",
        color: "btn-outline-primary",
        les_cheques: []
      },
      {
        id: "2",
        titre: "Tous les cheques",
        color: "btn-outline-secondary",
        les_cheques: []
      },
      {
        id: "3",
        titre: "Echus non encaissés",
        color: "btn-outline-danger",
        les_cheques: []
      },
      {
        id: "4",
        titre: "Non encore échus",
        color: "btn-outline-warning",
        les_cheques: []
      },
      {
        id: "5",
        titre: "Non encaissés",
        color: "btn-outline-danger",
        les_cheques: []
      },
      {
        id: "6",
        titre: "Ajoutés aujourd'hui",
        color: "btn-outline-primary",
        les_cheques: []
      },
      {
        id: "7",
        titre: "Litiges",
        color: "btn-outline-secondary",
        les_cheques: []
      },

    ],
    periode: {
      date: {
        debut: "",
        fin: ""
      }
    }
  }
  cheque_to_edit: any = undefined
  @ViewChild('edit_cheque')
  edit_cheque!: EditChequeComponent
  loading_export_data = false

  constructor(public api: ApiService, private modalService: NgbModal) {
  }
  ngOnInit(): void {
    this.get_cheque()
  }
  get_cheque() {
    this.loading_get_cheque = true;
    this.api.taf_post("comptabilite_cheque/get",{ id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      //when success
      this.loading_get_cheque = false;
      if (reponse.status) {
        this.api.les_cheques = reponse.data
        this.classify_all_cheque()
        console.log("Opération effectuée avec succés sur la table cheque. Réponse= ", reponse);
      } else {
        console.log("L\'opération sur la table cheque a échoué. Réponse= ", reponse);
      }
    },
      (error: any) => {
        //when error
        this.loading_get_cheque = false;
        console.log("Erreur inconnue! ", error);
      })
  }
  classify_all_cheque() {
    this.selection.les_categories.forEach((une_categorie: any) => {
      une_categorie.all_cheques = this.filter_from_selection(une_categorie.id)
      une_categorie.les_cheques = Object.assign([], une_categorie.all_cheques)
    });
    console.log(this.selection)
    this.selection_change(this.selection.active)
  }
  selection_change(indice: number) {
    console.log(indice)
    this.clear_filter_inputs()
    this.selection.active = indice + ""
    this.selection.les_cheques = this.selection.les_categories[(+indice) - 1].les_cheques
    this.filter_input_change({})
  }
  clear_filter_inputs() {
    // this.api.terme_recherche = ''
    for (const une_colonne of this.api.settings.cheque.column.selected) {
      une_colonne.terme_recherche = ''
    }
  }
  filter_from_selection(indice: number) {
    indice = +indice
    let resultat: any[] = []
    switch (indice) {
      case 1:
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          let diff = moment().isSame(moment(un_cheque.echeance, "DD/MM/YYYY"), 'day')
          //console.log("diff= ",diff)
          return diff
        })
        break;
      case 2:// tous les chequeques
        resultat = this.api.les_cheques.map((un_cheque: any) => {
          let diff = moment().isAfter(moment(un_cheque.echeance, "DD/MM/YYYY"), 'day')
          //console.log("diff= ",diff)
          un_cheque.is_ene = (diff && un_cheque.date_encaissement.trim() == '')
          return un_cheque
        })
        break;
      case 3:
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          let diff = moment().isAfter(moment(un_cheque.echeance, "DD/MM/YYYY"), 'day')
          //console.log("diff= ",diff)
          return diff && un_cheque.date_encaissement.trim() == ''
        })
        break;
      case 4:
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          let diff = moment().isBefore(moment(un_cheque.echeance, "DD/MM/YYYY"), 'day')
          //console.log("diff= ",diff)
          return diff
        })
        break;
      case 5:// non encaisses
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          return un_cheque.date_encaissement.trim() == ''
        })
        break;
      case 6:// aujourd'hui
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          let diff = moment().isSame(moment(un_cheque.date, "DD/MM/YYYY"), 'day')
          //console.log("diff= ",diff)
          return diff
        })
        break;
      case 7:// litiges
        resultat = this.api.les_cheques.filter((un_cheque: any) => {
          let echeance_invalide = moment(un_cheque.echeance, "DD/MM/YYYY").isValid()
          //let date_invalide=moment(un_cheque.date, "DD/MM/YYYY").isValid()
          //let date_encaissement_invalide=moment(un_cheque.date_encaissement, "DD/MM/YYYY").isValid()
          return (!echeance_invalide)
        })
        break;

      default:
        console.log("Selection inconnue")
        break;
    }
    return resultat;
  }
  filter_input_change(selected_colonne: any) {
    console.log("filter_input_change= ", selected_colonne)
    this.selection.les_cheques = this.selection.les_categories[+this.selection.active - 1].all_cheques.filter((un_cheque: any) => {
      // for (const une_colonne of this.api.settings.cheque.column.selected) {
      //   if (!(un_cheque[une_colonne.key].toLowerCase().includes(une_colonne.terme_recherche.toLowerCase()) || une_colonne.terme_recherche == '')) {
      //     return false
      //   }
      // }
      let text = this.filter.text == "" || JSON.stringify(un_cheque).toLowerCase().includes(this.filter.text.toLowerCase())// text
      return text
    })
  }
  refresh_data() {
    this.selection.periode = {
      date: {
        debut: "",
        fin: ""
      }
    }
    this.get_cheque()
  }
  async exporter_fichier() {
    this.loading_export_data = true

    let data_to_export = this.selection.les_cheques.map((un_cheque: any) => {
      delete un_cheque.id_cheque
      delete un_cheque.id_utilisateur
      return un_cheque
    })
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data_to_export, {});
    /* generate workbook and add the worksheet */
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, worksheet, 'Feuille1');

    console.log("Exporting data", worksheet)
    /* save to file */
    let filename = "JantPharma.Comptabilité.Cheque" + (moment().format("Do_MMMM_YYYY_h_mm_ss")) + '.xlsx'
    await XLSX.writeFile(wb, filename);
    this.loading_export_data = false
  }
  get_montant_total(les_cheques: any[]) {
    let resultat = {
      total: 0,
      correct: 0,
      incorrect: 0
    }
    les_cheques.forEach((un_cheque: any) => {
      let montant = un_cheque.montant.trim()
      if (isNaN(montant)) {
        resultat.incorrect++
      } else {
        resultat.correct++
        resultat.total += parseFloat(montant)
      }
    });
    return resultat
  }
  cb_select_periode(periode: any) {
    console.log("periode= ", periode)
    this.selection.periode = periode
    this.selection.les_categories.forEach((une_categorie: any) => {
      une_categorie.all_cheques = une_categorie.all_cheques.filter((un_cheque: any) => {
        let diff1 = moment(this.selection.periode.date.debut_formatted, "DD/MM/YYYY").isBefore(moment(un_cheque.date, "DD/MM/YYYY"), 'day')
        let diff2 = moment(this.selection.periode.date.fin_formatted, "DD/MM/YYYY").isAfter(moment(un_cheque.date, "DD/MM/YYYY"), 'day')
        return diff1 && diff2
      })
      une_categorie.les_cheques = une_categorie.all_cheques
    });
    this.selection_change(this.selection.active)
  }
  is_ene(un_cheque: any) {
    return un_cheque.is_ene
  }
  openModal_add_comptabilite_cheque() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddChequeComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.api.les_cheques = this.api.les_cheques.concat(result.data)
        this.classify_all_cheque()
      } else {

      }
    })
  }
  openModal_edit_comptabilite_cheque(one_comptabilite_cheque: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditChequeComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.un_cheque = one_comptabilite_cheque;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.api.les_cheques[this.api.les_cheques.indexOf(one_comptabilite_cheque)] = result.data
        this.classify_all_cheque()
      } else {

      }
    })
  }

  // filter_change() {
  //   console.log("filter= ", this.filter)
  //   this.list = this.details.les_especes.filter((one_comptabilite_cheque: any) => {
  //     let text = this.filter.text == "" || JSON.stringify(one_comptabilite_cheque).toLowerCase().includes(this.filter.text.toLowerCase())// text
  //     return text && id_type_espece
  //   })
  // }

}
