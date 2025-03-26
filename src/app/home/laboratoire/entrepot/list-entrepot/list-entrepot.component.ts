import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { AddEntrepotComponent } from '../add-entrepot/add-entrepot.component';
import { EditEntrepotComponent } from '../edit-entrepot/edit-entrepot.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,AddEntrepotComponent,EditEntrepotComponent,NgxPaginationModule,RouterLink],
  selector: 'app-list-entrepot',
  templateUrl: './list-entrepot.component.html',
  styleUrls: ['./list-entrepot.component.scss']
})
export class ListEntrepotComponent {
  @ViewChild('closseAddEntrepotModal') closseAddEntrepotModal!: ElementRef;
  @ViewChild('closseUpdateEntrepotModal') closseUpdateEntrepotModal!: ElementRef;



  loading_get_entrepot = false
  les_entrepots: any[] = []
  list: any[] = []
  selected_entrepot: any = undefined
  entrepot_to_edit: any = undefined
  loading_delete_entrepot = false

  expanded: boolean = false;
  filter: any = {
    text: "",
    type_entrepot: "",
    les_types_entrepots: []
  }
  p: number = 1;

  constructor(public api: LaboratoireService,) {

  }
  ngOnInit(): void {
    this.get_entrepot()
  }
  get_entrepot() {
    this.loading_get_entrepot = true;
    this.api.taf_post("entrepot/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_entrepots = reponse.data
        this.get_les_types_entrepot(this.les_entrepots)
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table entrepot. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table entrepot a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_entrepot = false;
    }, (error: any) => {
      this.loading_get_entrepot = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_entrepots.unshift(event.entrepot);
      this.get_entrepot();
      this.closseAddEntrepotModal.nativeElement.click();
    } else {

    }
  }
  after_edit(params: any) {
    // this.les_entrepots[this.les_entrepots.indexOf(this.entrepot_to_edit)] = params.new_data;
    this.get_entrepot();
    this.closseUpdateEntrepotModal.nativeElement.click();
  }
  voir_plus(one_entrepot: any) {
    this.selected_entrepot = one_entrepot
  }
  on_click_edit(one_entrepot: any) {
    this.entrepot_to_edit = one_entrepot
  }
  on_close_modal_edit() {
    this.entrepot_to_edit = undefined
  }
  async delete_entrepot(entrepot: any) {
    if (await this.api.Swal_confirm("Êtes vous sûr de vouloir supprimer", "cette action est irréversible")) {
      this.loading_delete_entrepot = true;
      this.api.taf_post("entrepot/delete", entrepot, (reponse: any) => {
        //when success
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table entrepot . Réponse = ", reponse)
          this.get_entrepot()
          this.api.Swal_success("Opération effectuée avec succés");
        } else {
          console.log("L'opération sur la table entrepot  a échoué. Réponse = ", reponse)
          alert("L'opération a échouée")
        }
        this.loading_delete_entrepot = false;
      },
        (error: any) => {
          //when error
          console.log("Erreur inconnue! ", error)
          this.loading_delete_entrepot = false;
        })
    }
  }
  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_entrepots.filter((one_entrepot: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_entrepot).toLowerCase().includes(this.filter.text.toLowerCase())// text
      let type_entrepot = this.filter.type_entrepot == "" || one_entrepot.libelle == this.filter.type_entrepot

      return text && type_entrepot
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
