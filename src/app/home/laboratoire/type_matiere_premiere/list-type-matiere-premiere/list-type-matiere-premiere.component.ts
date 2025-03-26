import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { EditTypeMatierePremiereComponent } from '../edit-type-matiere-premiere/edit-type-matiere-premiere.component';
import { AddTypeMatierePremiereComponent } from '../add-type-matiere-premiere/add-type-matiere-premiere.component';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule, NgxPaginationModule,EditTypeMatierePremiereComponent,AddTypeMatierePremiereComponent,RouterLink],
  selector: 'app-list-type-matiere-premiere',
  templateUrl: './list-type-matiere-premiere.component.html',
  styleUrl: './list-type-matiere-premiere.component.scss'
})
export class ListTypeMatierePremiereComponent {
  @ViewChild('closseAddTypematiere_premiereModal') closseAddTypematiere_premiereModal!: ElementRef;
  @ViewChild('closseUpdateTypematiere_premiereModal') closseUpdateTypematiere_premiereModal!: ElementRef;

  loading_get_type_matiere_premiere = false
  les_type_matiere_premieres: any[] = []
  selected_type_matiere_premiere: any = undefined
  type_matiere_premiere_to_edit: any = undefined
  loading_delete_type_matiere_premiere = false

  list: any[] = [];
  filter: any = {
    text: "",
    les_type_matiere_premieres: []
  }
  p: number = 1;

  constructor(public api: LaboratoireService,) {

  }
  ngOnInit(): void {
    this.get_type_matiere_premiere()
  }
  get_type_matiere_premiere() {
    this.loading_get_type_matiere_premiere = true;
    this.api.taf_post("type_matiere_premiere/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_type_matiere_premieres = reponse.data
        this.get_les_types_matiere_premiere(this.les_type_matiere_premieres)
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table type_matiere_premiere. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table type_matiere_premiere a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_type_matiere_premiere = false;
    }, (error: any) => {
      this.loading_get_type_matiere_premiere = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      // this.les_type_matiere_premieres.unshift(event.type_matiere_premiere)
      this.get_type_matiere_premiere();
      this.closseAddTypematiere_premiereModal.nativeElement.click();
    } else {

    }
  }
  after_edit(params: any) {
    // this.les_type_matiere_premieres[this.les_type_matiere_premieres.indexOf(this.type_matiere_premiere_to_edit)] = params.new_data;
    this.get_type_matiere_premiere();
    this.closseUpdateTypematiere_premiereModal.nativeElement.click();
  }
  voir_plus(one_type_matiere_premiere: any) {
    this.selected_type_matiere_premiere = one_type_matiere_premiere
  }
  on_click_edit(one_type_matiere_premiere: any) {
    this.type_matiere_premiere_to_edit = one_type_matiere_premiere
  }
  on_close_modal_edit() {
    this.type_matiere_premiere_to_edit = undefined
  }
  async delete_type_matiere_premiere(type_matiere_premiere: any) {
    if (await this.api.Swal_confirm("Êtes vous sûr de vouloir supprimer", "cette action est irréversible")) {
      this.loading_delete_type_matiere_premiere = true;
      this.api.taf_post("type_matiere_premiere/delete", type_matiere_premiere, (reponse: any) => {
        //when success
        if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table type_matiere_premiere . Réponse = ", reponse)
          this.get_type_matiere_premiere()
          this.api.Swal_success("Opération effectuée avec succés");
        } else {
          console.log("L'opération sur la table type_matiere_premiere  a échoué. Réponse = ", reponse)
          alert("L'opération a échouée")
        }
        this.loading_delete_type_matiere_premiere = false;
      },
        (error: any) => {
          //when error
          console.log("Erreur inconnue! ", error)
          this.loading_delete_type_matiere_premiere = false;
        })
    }
  }

  filter_change() {
    console.log("filter= ", this.filter)
    this.list = this.les_type_matiere_premieres.filter((one_type_matiere_premiere: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_type_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase())// text
      // let type_matiere_premiere = this.filter.type_matiere_premiere == "" || one_type_matiere_premiere.libelle == this.filter.type_matiere_premiere

      return text
    })
  }
  get_les_types_matiere_premiere(les_matiere_premieres: any[]) {
    this.filter.les_types_matiere_premieres = les_matiere_premieres.reduce((res: string[], actu: any) => {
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
