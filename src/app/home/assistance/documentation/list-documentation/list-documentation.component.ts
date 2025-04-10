import { Component } from '@angular/core';
import { AddDocumentationComponent } from '../add-documentation/add-documentation.component';
import { EditDocumentationComponent } from '../edit-documentation/edit-documentation.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AssistanceApiService } from '../../../../service/assistanceApi/assistance-api.service';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../service/api/api.service';
import { FormsModule } from '@angular/forms';
import { FormattagePipe } from "../../../../pipe/formattage.pipe";
@Component({
  selector: 'app-list-documentation',
  standalone: true, // Composant autonome
  imports: [AddDocumentationComponent, EditDocumentationComponent, CommonModule, FormsModule, FormattagePipe], // Dépendances importées
  templateUrl: './list-documentation.component.html',
  styleUrls: ['./list-documentation.component.css']
})
export class ListDocumentationComponent {
  loading_get_documentation = false
  les_documentations: any[] = []
  list: any[] = []
  selected_documentation: any = undefined
  documentation_to_edit: any = undefined
  loading_delete_documentation = false
  filter: any = {
    text: "",
  }
  constructor(public api: AssistanceApiService, private modalService: NgbModal, public api1: ApiService) {

  }
  ngOnInit(): void {
    this.get_documentation()
  }
  get_documentation() {
    this.loading_get_documentation = true;
    this.api.taf_post("documentation/get", {}, (reponse: any) => {
      if (reponse.status) {
        this.les_documentations = reponse.data
        this.filter_change()

        console.log("Opération effectuée avec succés sur la table documentation. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table documentation a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_get_documentation = false;
    }, (error: any) => {
      this.loading_get_documentation = false;
    })
  }

  voir_plus(one_documentation: any) {
    this.selected_documentation = one_documentation
  }
  on_click_edit(one_documentation: any) {
    this.documentation_to_edit = one_documentation
  }
  on_close_modal_edit() {
    this.documentation_to_edit = undefined
  }
  delete_documentation(documentation: any) {
    this.loading_delete_documentation = true;
    this.api.taf_post("documentation/delete", documentation, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table documentation . Réponse = ", reponse)
        this.get_documentation()
        this.api.Swal_success("Opération éffectuée avec succés")
      } else {
        console.log("L'opération sur la table documentation  a échoué. Réponse = ", reponse)
        this.api.Swal_error("L'opération a echoué")
      }
      this.loading_delete_documentation = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_documentation = false;
      })
  }
  openModal_add_documentation(one_documentation?: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddDocumentationComponent, { ...options, backdrop: 'static' })
    modalRef.componentInstance.one_documentation = one_documentation;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_documentation()
      } else {

      }
    })
  }
  openModal_edit_documentation(one_documentation: any) {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "lg"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(EditDocumentationComponent, { ...options, backdrop: 'static', })
    modalRef.componentInstance.documentation_to_edit = one_documentation;
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_documentation()
      } else {

      }
    })
  }
  filter_change() {
    this.list = this.les_documentations.filter((one: any) => {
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