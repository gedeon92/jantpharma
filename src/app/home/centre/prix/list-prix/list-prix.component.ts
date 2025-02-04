import { Component, ElementRef, ViewChild } from '@angular/core';
import { Location } from '@angular/common';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-prix',
  templateUrl: './list-prix.component.html',
  styleUrls: ['./list-prix.component.scss']
})
export class ListPrixComponent {
  @ViewChild('closseAddPrixModal') closseAddPrixModal!: ElementRef;
  @ViewChild('closseEditPrixModal') closseEditPrixModal!: ElementRef;

  loading_get_prix = false
  les_prixs: any[] = []
  list: any[] = []
  selected_prix: any = undefined
  prix_to_edit: any = undefined
  loading_delete_prix = false
  filter: any = {
    text: "",
    // status:"1"
  }

  p: number = 1;
  constructor(public api: ApiService,public location:Location) {

  }
  ngOnInit(): void {
    this.get_prix()
  }
  get_prix() {
    this.loading_get_prix = true;
    this.api.taf_post("facturation_prix/get", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_prixs = reponse.data
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table prix. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table prix a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_prix = false;
    }, (error: any) => {
      this.loading_get_prix = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.closseAddPrixModal.nativeElement.click();
      this.get_prix()
    } else {
    }
  }
  after_edit(params: any) {
    this.closseEditPrixModal.nativeElement.click();
    this.get_prix();
    // this.les_prixs[this.les_prixs.indexOf(this.prix_to_edit)]=params.new_data
  }
  voir_plus(one_prix: any) {
    this.selected_prix = one_prix
  }
  on_click_edit(one_prix: any) {
    this.prix_to_edit = one_prix
  }
  on_close_modal_edit(){
    this.prix_to_edit=undefined
  }
  delete_prix (prix : any){
    this.loading_delete_prix = true;
    this.api.taf_post("prix/delete", prix,(reponse: any)=>{
      //when success
      if(reponse.status){
        console.log("Opération effectuée avec succés sur la table prix . Réponse = ",reponse)
        this.get_prix()
        alert("Opération effectuée avec succés")
      }else{
        console.log("L'opération sur la table prix  a échoué. Réponse = ",reponse)
        alert("L'opération a échouée")
      }
      this.loading_delete_prix = false;
    },
    (error: any)=>{
      //when error
      console.log("Erreur inconnue! ",error)
      this.loading_delete_prix = false;
    })
  }
  go_back(){
    this.location.back()
  }
  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_prixs.filter((one_privilege: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_privilege).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let status = this.filter.status == "" || one_privilege.status==this.filter.status
      return text && status
    })
  }
}
