import { Component } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { AddCaisseSessionComponent } from '../add-caisse-session/add-caisse-session.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-list-caisse-session',
  templateUrl: './list-caisse-session.component.html',
  styleUrls: ['./list-caisse-session.component.scss']
})
export class ListCaisseSessionComponent {
  loading_get_caisse_session = false
  les_caisse_sessions: any[] = []
  selected_caisse_session: any = undefined
  caisse_session_to_edit: any = undefined
  loading_delete_caisse_session = false
  constructor(public api: ApiService, public modalService : NgbModal) {

  }
  ngOnInit(): void {
    this.get_caisse_session()
  }
  get_caisse_session() {
    this.loading_get_caisse_session = true;
    this.api.taf_post("caisse_session/get", {"id_entreprise" : +this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_caisse_sessions = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_caisse_session = false;
    }, (error: any) => {
      this.loading_get_caisse_session = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.les_caisse_sessions.unshift(event.caisse_session)
    } else {

    }
  }
  after_edit(params: any) {
    this.les_caisse_sessions[this.les_caisse_sessions.indexOf(this.caisse_session_to_edit)]=params.new_data
  }
  voir_plus(one_caisse_session: any) {
    this.selected_caisse_session = one_caisse_session
  }
  on_click_edit(one_caisse_session: any) {
    this.caisse_session_to_edit = one_caisse_session
  }
  on_close_modal_edit(){
    this.caisse_session_to_edit=undefined
  }
  delete_caisse_session (caisse_session : any){
    this.loading_delete_caisse_session = true;
    this.api.taf_post("caisse_session/delete", caisse_session,(reponse: any)=>{
      //when success
      if(reponse.status){
        console.log("Opération effectuée avec succés sur la table caisse_session . Réponse = ",reponse)
        this.get_caisse_session()
        alert("Opération effectuée avec succés")
      }else{
        console.log("L'opération sur la table caisse_session  a échoué. Réponse = ",reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_caisse_session = false;
    },
    (error: any)=>{
      //when error
      console.log("Erreur inconnue! ",error)
      this.loading_delete_caisse_session = false;
    })
  }
  openModal_add_caisse_session() {
    let options: any = {
      centered: true,
      scrollable: true,
      size: "xl"//'sm' | 'lg' | 'xl' | string
    }
    const modalRef = this.modalService.open(AddCaisseSessionComponent, { ...options, backdrop: 'static' })
    modalRef.result.then((result: any) => {
      console.log('Modal closed with:', result);
      if (result?.status) {
        this.get_caisse_session()
      } else {

      }
    })
  }
}
