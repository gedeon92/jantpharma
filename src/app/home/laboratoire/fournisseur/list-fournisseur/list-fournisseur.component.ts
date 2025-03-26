import { Component, ElementRef, ViewChild } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxPaginationModule } from 'ngx-pagination';
import { EditFournisseurComponent } from '../edit-fournisseur/edit-fournisseur.component';
import { AddFournisseurComponent } from '../add-fournisseur/add-fournisseur.component';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule, FormsModule,NgxPaginationModule,EditFournisseurComponent,AddFournisseurComponent,RouterLink],
  selector: 'app-list-fournisseur',
  templateUrl: './list-fournisseur.component.html',
  styleUrls: ['./list-fournisseur.component.scss']
})
export class ListFournisseurComponent {
  @ViewChild('closseAddFournisseurModal') closseAddFournisseurModal!: ElementRef;
  @ViewChild('closseEditFournisseurModal') closseEditFournisseurModal!: ElementRef;

  loading_get_fournisseur = false
  les_fournisseurs: any[] = []
  selected_fournisseur: any = undefined
  fournisseur_to_edit: any = undefined
  loading_delete_fournisseur = false

  list: any;
  filter: any = {
    text: "",
    les_fournisseurs: []
  }
  p: number = 1;

  constructor(public api: LaboratoireService,) {

  }
  ngOnInit(): void {
    this.get_fournisseur()
  }
  get_fournisseur() {
    this.loading_get_fournisseur = true;
    this.api.taf_post("fournisseur/get", { id_entreprise: this.api.current_entreprise.id_entreprise }, (reponse: any) => {
      if (reponse.status) {
        this.les_fournisseurs = reponse.data;
        this.get_les_fournisseur(this.les_fournisseurs)
        this.filter_change()
        console.log("Opération effectuée avec succés sur la table fournisseur. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table fournisseur a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_fournisseur = false;
    }, (error: any) => {
      this.loading_get_fournisseur = false;
    })
  }

  after_add(event: any) {
    if (event.status) {
      this.get_fournisseur();
      this.closseAddFournisseurModal.nativeElement.click();
      // this.les_fournisseurs.unshift(event.fournisseur)
    } else {

    }
  }
  after_edit(params: any) {
    this.get_fournisseur();
    this.closseEditFournisseurModal.nativeElement.click();
    // this.les_fournisseurs[this.les_fournisseurs.indexOf(this.fournisseur_to_edit)]=params.new_data
  }
  voir_plus(one_fournisseur: any) {
    this.selected_fournisseur = one_fournisseur
  }
  on_click_edit(one_fournisseur: any) {
    this.fournisseur_to_edit = one_fournisseur
  }
  on_close_modal_edit() {
    this.fournisseur_to_edit = undefined
  }
  delete_fournisseur(fournisseur: any) {
    this.loading_delete_fournisseur = true;
    this.api.taf_post("fournisseur/delete", fournisseur, (reponse: any) => {
      //when success
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table fournisseur . Réponse = ", reponse)
        this.get_fournisseur()
        this.api.Swal_success("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table fournisseur  a échoué. Réponse = ", reponse)
        this.api.Swal_error("L'opération a échouée")
      }
      this.loading_delete_fournisseur = false;
    },
      (error: any) => {
        //when error
        console.log("Erreur inconnue! ", error)
        this.loading_delete_fournisseur = false;
      })
  }

  filter_change() {
    this.list = this.les_fournisseurs.filter((one_fournisseur: any) => {
      let text = this.filter.text == "" || JSON.stringify(one_fournisseur).toLowerCase().includes(this.filter.text.toLowerCase())// text
      // let type_fournisseur = this.filter.id_fournisseur == "" || one_fournisseur.id_fournisseur == this.filter.id_fournisseur

      return text;
    })
  }
  get_les_fournisseur(les_fournisseur: any[]) {
    this.filter.les_fournisseurs = les_fournisseur.reduce((res: any[], actu: any) => {
      let actu_exist = res.find((one: any) => one.id_fournisseur == actu.id_fournisseur)
      if (actu_exist) {// si actu existe deja dans res
        // rien
      } else {
        res.push(actu)
      }
      return res
    }, [])
  }
}
