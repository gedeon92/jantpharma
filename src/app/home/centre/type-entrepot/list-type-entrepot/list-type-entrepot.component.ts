import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-type-entrepot',
  templateUrl: './list-type-entrepot.component.html',
  styleUrls: ['./list-type-entrepot.component.scss']
})
export class ListTypeEntrepotComponent {
  @ViewChild('closseAddTypeEntrepotModal') closseAddTypeEntrepotModal!: ElementRef;
  @ViewChild('closseUpdateTypeEntrepotModal') closseUpdateTypeEntrepotModal!: ElementRef;



  loading_get_type_entrepot = false
  les_type_entrepots: any[] = []
  selected_type_entrepot: any = undefined
  type_entrepot_to_edit: any = undefined
  loading_delete_type_entrepot = false

  list: any;
  filter: any = {
    text: "",
    les_type_entrepots: []
  }
  p: number = 1;

  constructor(public api: ApiService,) {

  }
  ngOnInit(): void {
    this.get_type_entrepot()
  }
  get_type_entrepot() {
    this.loading_get_type_entrepot = true;
    this.api.taf_post("facturation_type_entrepot/get", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_type_entrepots = reponse.data
        this.get_les_types_entrepot(this.les_type_entrepots)
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table type_entrepot. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table type_entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_type_entrepot = false;
    }, (error: any) => {
      this.loading_get_type_entrepot = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_type_entrepots.unshift(event.type_entrepot)
      this.get_type_entrepot();
      this.closseAddTypeEntrepotModal.nativeElement.click();
    } else {

    }
  }
  after_edit(params: any) {
    // this.les_type_entrepots[this.les_type_entrepots.indexOf(this.type_entrepot_to_edit)] = params.new_data;
    this.get_type_entrepot();
    this.closseUpdateTypeEntrepotModal.nativeElement.click();
  }
  voir_plus(one_type_entrepot: any) {
    this.selected_type_entrepot = one_type_entrepot
  }
  on_click_edit(one_type_entrepot: any) {
    this.type_entrepot_to_edit = one_type_entrepot
  }
  on_close_modal_edit() {
    this.type_entrepot_to_edit = undefined
  }
  async delete_type_entrepot(type_entrepot: any) {
    if (await this.api.Swal_confirm("Êtes vous sûr de vouloir supprimer","cette action est irréversible")) {
      this.loading_delete_type_entrepot = true;
      this.api.taf_post("facturation_type_entrepot/delete", type_entrepot, (reponse: any) => {
        //when success
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table type_entrepot . Réponse = ", reponse)
          this.get_type_entrepot()
          this.api.Swal_success("Opération effectuée avec succés");
        } else {
          console.log("L'opération sur la table type_entrepot  a échoué. Réponse = ", reponse)
          alert("L'opération a échouée")
        }
        this.loading_delete_type_entrepot = false;
      },
        (error: any) => {
          //when error
          console.log("Erreur inconnue! ", error)
          this.loading_delete_type_entrepot = false;
        })
    }
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_type_entrepots.filter((one_type_entrepot: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_type_entrepot).toLowerCase().includes(this.filter.text.toLowerCase())// text
      // let type_entrepot = this.filter.type_entrepot == "" || one_type_entrepot.libelle == this.filter.type_entrepot

      return text
    })
  }
  get_les_types_entrepot(les_entrepots: any[]) {
    this.filter.les_types_entrepots = les_entrepots.reduce((res: string[], actu: any) => {
      let actu_exist = res.find((one: any) => one == actu.libelle)
      if (actu_exist) {// si actu existe deja dans res
        // rien
      } else {
        res.push(actu.libelle)
      }
      return res
    }, [])
  }
}
