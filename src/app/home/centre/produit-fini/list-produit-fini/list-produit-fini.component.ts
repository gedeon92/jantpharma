import { Component, ElementRef, ViewChild } from '@angular/core';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-list-produit-fini',
  templateUrl: './list-produit-fini.component.html',
  styleUrls: ['./list-produit-fini.component.scss']
})
export class ListProduitFiniComponent {
  @ViewChild('CloseAddModalProduitFini') CloseAddModalProduitFini!: ElementRef
  @ViewChild('CloseUpdateModalProduitFini') CloseUpdateModalProduitFini!: ElementRef

  loading_get_produit_fini = false
  les_produit_finis: any[] = []
  selected_produit_fini: any = undefined
  produit_fini_to_edit: any = undefined
  loading_delete_produit_fini = false
  filter: any = {
    les_produit_fini: [],
    text: "",
    date_debut: '',
    date_fin: '',
  }

  list: any;
  p: number = 1;

  constructor(public api: ApiService,) {}
  ngOnInit(): void {
    this.get_produit_fini()
  }
  get_produit_fini() {
    this.loading_get_produit_fini = true;
    this.api.taf_post("facturation_produit_fini/get", {id_entreprise: this.api.current_entreprise.id_entreprise}, (reponse: any) => {
      if (reponse.status) {
        this.les_produit_finis = reponse.data;
        this.filter_change();
        console.log("Opération effectuée avec succés sur la table produit_fini. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table produit_fini a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_produit_fini = false;
    }, (error: any) => {
      this.loading_get_produit_fini = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_produit_finis.unshift(event.produit_fini)
      this.get_produit_fini();
      this.CloseAddModalProduitFini.nativeElement.click();
    } else {

    }
  }
  after_edit(params: any) {
    // this.les_produit_finis[this.les_produit_finis.indexOf(this.produit_fini_to_edit)] = params.new_data
    this.get_produit_fini();
    this.CloseUpdateModalProduitFini.nativeElement.click();
  }
  voir_plus(one_produit_fini: any) {
    this.selected_produit_fini = one_produit_fini
  }
  on_click_edit(one_produit_fini: any) {
    this.produit_fini_to_edit = one_produit_fini
  }
  on_close_modal_edit() {
    this.produit_fini_to_edit = undefined
  }
  async delete_produit_fini(produit_fini: any) {
    if (await this.api.Swal_confirm("Êtes vous sûr de vouloir supprimer","cette action est irréversible")) {
      this.loading_delete_produit_fini = true;
      this.api.taf_post("facturation_produit_fini/delete", produit_fini, (reponse: any) => {
        //when success
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table produit_fini . Réponse = ", reponse)
          this.get_produit_fini()
          alert("Opération effectuée avec succés")
        } else {
          console.log("L'opération sur la table produit_fini  a échoué. Réponse = ", reponse)
          alert("L'opération a échouée")
        }
        this.loading_delete_produit_fini = false;
      },
        (error: any) => {
          //when error
          console.log("Erreur inconnue! ", error)
          this.loading_delete_produit_fini = false;
        })
    }
  }

  prev() {
    console.log(this.filter)
    this.filter.date_debut = moment(this.filter.date_debut).subtract(1, "day").format("YYYY-MM-DD")
    this.filter.date_fin = this.filter.date_debut

    console.log(this.filter)
    this.on_date_change()
  }
  next() {
    console.log(this.filter)
    this.filter.date_debut = moment(this.filter.date_debut).add(1, "day").format("YYYY-MM-DD")
    this.filter.date_fin = this.filter.date_debut
    console.log(this.filter)
    this.on_date_change()

  }

  on_date_change() {
    // this.get_compteur();
    // this.get_entre_production();
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_produit_finis.filter((one_matiere_premiere: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase());
      let date_debut = !this.filter.date_debut || moment(one_matiere_premiere.created_at).isSameOrAfter(this.filter.date_debut, 'day');
      let date_fin = !this.filter.date_fin || moment(one_matiere_premiere.created_at).isSameOrBefore(this.filter.date_fin, 'day');
      return text && date_debut && date_fin;
    })
  }

  get_les_produit_fini(les_produit_fini: any[]) {
    this.filter.les_produit_fini = les_produit_fini.reduce((res: any[], actu: any) => {
      let actu_exist = res.find((one: any) => one.id_approvisionnement == actu.id_approvisionnement)
      if (actu_exist) {// si actu existe deja dans res
        // rien
      } else {
        res.push(actu)
      }
      // console.log(res);

      return res
    }, [])
  }
}
