import { Component } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddCaisseCaisseComponent } from '../add-caisse-caisse/add-caisse-caisse.component';
@Component({
  selector: 'app-list-caisse-caisse',
  templateUrl: './list-caisse-caisse.component.html',
  styleUrls: ['./list-caisse-caisse.component.scss']
})
export class ListCaisseCaisseComponent {
  loading_get_caisse_caisse = false
  les_caisse_caisses: any[] = []
  selected_caisse_caisse: any = undefined
  caisse_caisse_to_edit: any = undefined
  loading_delete_caisse_caisse = false
  constructor(public api: ApiService, private modalService: NgbModal) {

  }
  ngOnInit(): void {
    this.get_caisse_caisse()
  }
  get_caisse_caisse() {
    this.loading_get_caisse_caisse = true;
    this.api.taf_post("caisse_caisse/get", {"id_entreprise" : this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_caisse_caisses = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_caisse_caisse = false;
    }, (error: any) => {
      this.loading_get_caisse_caisse = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_caisse_caisses.unshift(event.caisse_caisse)
    } else {

    }
  }
  after_edit(params: any) {
    this.les_caisse_caisses[this.les_caisse_caisses.indexOf(this.caisse_caisse_to_edit)]=params.new_data
  }
  voir_plus(one_caisse_caisse: any) {
    this.selected_caisse_caisse = one_caisse_caisse
  }
  on_click_edit(one_caisse_caisse: any) {
    this.caisse_caisse_to_edit = one_caisse_caisse
  }
  on_close_modal_edit(){
    this.caisse_caisse_to_edit=undefined
  }
  delete_caisse_caisse (caisse_caisse : any){
    this.loading_delete_caisse_caisse = true;
    this.api.taf_post("caisse_caisse/delete", caisse_caisse,(reponse: any)=>{
      //when success
      if(reponse.status){
        console.log("Opération effectuée avec succés sur la table caisse_caisse . Réponse = ",reponse)
        this.get_caisse_caisse()
        alert("Opération effectuée avec succés")
      }else{
        console.log("L'opération sur la table caisse_caisse  a échoué. Réponse = ",reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_caisse_caisse = false;
    },
    (error: any)=>{
      //when error
      console.log("Erreur inconnue! ",error)
      this.loading_delete_caisse_caisse = false;
    })
  }
  openModal_add_caisse_caisse() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddCaisseCaisseComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_caisse()
      } else {

      }
    })
  }
}
