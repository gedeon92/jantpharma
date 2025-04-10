import { Component } from '@angular/core';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { AddFaqComponent } from '../add-faq/add-faq.component';
import { EditFaqComponent } from '../edit-faq/edit-faq.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-faq',
  standalone: true, // Composant autonome
  imports: [AddFaqComponent, EditFaqComponent, CommonModule], // Dépendances importées
  templateUrl: './list-faq.component.html',
  styleUrls: ['./list-faq.component.css']
})
export class ListFaqComponent {
  loading_get_faq = false
  les_faqs: any[] = []
  list: any[] = []
  selected_faq: any = undefined
  faq_to_edit: any = undefined
  loading_delete_faq = false
  filter: any = {
    text: "",
  }
  constructor(public api: AssistanceApiService, private modalService: NgbModal, public api1: ApiService) {

  }
  ngOnInit(): void {
    this.get_faq()
  }
  get_faq() {
    this.loading_get_faq = true;
    this.api.taf_post("faq/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_faqs = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table faq. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table faq a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_faq = false;
    }, (error: any) => {
      this.loading_get_faq = false;
    })
  }

  voir_plus(one_faq: any) {
    this.selected_faq = one_faq
  }
  on_click_edit(one_faq: any) {
    this.faq_to_edit = one_faq
  }
  on_close_modal_edit() {
    this.faq_to_edit = undefined
  }
  delete_faq(faq: any) {
    this.loading_delete_faq = true;
    this.api.taf_post("faq/delete", faq, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table faq . Réponse = ", reponse)
        this.get_faq()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table faq  a échoué. Réponse = ", reponse)
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_delete_faq = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_faq = false;
      })
  }
  openModal_add_faq(one_faq?: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddFaqComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.one_faq = one_faq;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_faq()
      } else {

      }
    })
  }
  openModal_edit_faq(one_faq: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditFaqComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.faq_to_edit = one_faq;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_faq()
      } else {

      }
    })
  }
  filter_change() {
    this.list = this.les_faqs.filter((one: any) => {
      const text = JSON.stringify(one).toLowerCase().replace(/\s/g, '')
        .includes(this.filter.text.toLowerCase().replace(/\s/g, ''))
      return text
    }).reduce((res: any[], one: any) => {
      let index = res.findIndex((o: any) => o.categorie == one.categorie)
      if (index == -1) {
        one.les_autres = [Object.assign({}, one)]
        res.push(one)
      } else {
        res[index].les_autres.push(Object.assign({}, one))
      }
      return res
    }, [])
  }
}