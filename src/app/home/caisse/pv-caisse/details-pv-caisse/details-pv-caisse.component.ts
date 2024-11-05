import { Component, Input, OnInit } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPrintModule } from 'ngx-print';

@Component({
  selector: 'app-details-pv-caisse',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgxPrintModule],
  templateUrl: './details-pv-caisse.component.html',
  styleUrl: './details-pv-caisse.component.scss'
})
export class DetailsPvCaisseComponent implements OnInit {
  @Input()
  one_pv_caisse: any
  modes_payments: any[] = [FormsModule, ReactiveFormsModule, CommonModule]
  user_data: any;
  data: any
  loading_get_caisse_caisse: boolean = false
  les_signatures: any = {}
  base64: any

  constructor(public api: ApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    console.log("entreprise_courant",this.api.current_entreprise.id_entreprise)
    this.base64 = "data:image/png;base64"
    this.user_data = this.api.token.token_decoded.taf_data;
    console.log("one_pv_caisse", this.one_pv_caisse)
    if (this.one_pv_caisse.id_verificateur && this.one_pv_caisse.id_controleur) {
      this.get_signature()
    }
    this.details_modes_payments_items(this.one_pv_caisse)
  }
  details_modes_payments_items(les_modes_payments: any) {
    this.modes_payments = [];

    const details_espece_pv_caisse = les_modes_payments;

    if (details_espece_pv_caisse) {
      const numero_pv_caisse = details_espece_pv_caisse.id_pv_caisse;
      const details = JSON.parse(details_espece_pv_caisse.details_espece);
      const billets: any[] = [];
      const pieces: any[] = [];
      const electroniques: any[] = [];

      Object.keys(details).forEach(key => {
        const item = details[key];

        if (item.type_espece === 'Billets') {
          billets.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        } else if (item.type_espece === 'Pièces') {
          pieces.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        } else if (item.type_espece === 'Électroniques') {
          electroniques.push({
            value: item.value,
            nombre: item.nombre,
            total: item.total
          });
        }
      });

      if (billets.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Billets', items: billets });
      }
      if (pieces.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Pièces', items: pieces });
      }
      if (electroniques.length > 0) {
        this.modes_payments.push({ numero_pv_caisse: numero_pv_caisse, type: 'Électroniques', items: electroniques });
      }
    }
  }
  get_signature() {
    this.loading_get_caisse_caisse = true;
    this.api.taf_post("caisse_pv_caisse/signature", { "id_caissier": this.one_pv_caisse.id_caissier, "id_verificateur": this.one_pv_caisse.id_verificateur, "id_controleur": this.one_pv_caisse.id_controleur }, (reponse: any) => {
      if (reponse.status) {
        this.les_signatures = reponse.data
        if (this.les_signatures.signature_caissier.civilite == "masculin") {
          this.les_signatures.signature_caissier.genre = "Monsieur";
        } else {
          this.les_signatures.signature_caissier.genre = "Madame";
        }
        if (this.les_signatures.signature_controleur.civilite == "masculin") {
          this.les_signatures.signature_controleur.genre = "Monsieur";
        } else {
          this.les_signatures.signature_controleur.genre = "Madame";
        }
        if (this.les_signatures.signature_verificateur.civilite == "masculin") {
          this.les_signatures.signature_verificateur.genre = "Monsieur";
        } else {
          this.les_signatures.signature_verificateur.genre = "Madame";
        }
        
         console.log("les_signatures",this.les_signatures)
        //  console.log('Signature data:', this.les_signatures.signature_caissier.signature);
        // console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué");
      }
      this.loading_get_caisse_caisse = false;
    }, (error: any) => {
      this.loading_get_caisse_caisse = false;
    })
  }
}
