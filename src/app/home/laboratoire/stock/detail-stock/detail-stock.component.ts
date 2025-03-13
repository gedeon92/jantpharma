import { Component, Input, OnInit } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';

@Component({
  selector: 'app-detail-stock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail-stock.component.html',
  styleUrl: './detail-stock.component.scss'
})
export class DetailStockComponent implements OnInit {
  @Input()
  one_matiere_premiere: any
  filter: any = {
    text: '',
    date_debut: moment().subtract(1, "M").format("YYYY-MM-DD"),
    date_fin: moment().format("YYYY-MM-DD"),
    id_entrepot: '',
    les_entrepots: [],
    id_type_matiere_premiere: '',
    les_type_matiere_premieres: [],
    id_filtre: "",
    les_filtres: [
      { id_filtre: 1, libelle: "Expiré" },
      { id_filtre: 2, libelle: "En Rupture" },
      { id_filtre: 3, libelle: "En Rupture dans 10 jours" },
      { id_filtre: 4, libelle: "En Rupture dans 1 mois" },
    ],
    id_ordre: 1,
    les_ordres: []
  };
  list: any[] = []
  constructor(public api: LaboratoireService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.filter_change()
  }

  filter_change(type?: string) {
    console.log('filter= ', this.filter);
    if (type == "date") {
    } else {
      this.list = this.one_matiere_premiere.les_details.filter((one_matiere_premiere: any) => {
        let text = this.filter.text == '' || JSON.stringify(one_matiere_premiere).toLowerCase().includes(this.filter.text.toLowerCase()); // text
        let order: any = true;
        switch (this.filter.id_filtre) {
          case 1:// Expirés
            order = moment().isAfter(one_matiere_premiere.date_peremption);
            break;
          case 2:// Rupture
            order = one_matiere_premiere.restant <= 0;
            break;
          case 3:// Rupture dans 10 jours
            order = one_matiere_premiere.jour_restant <= 10;
            break;
          case 4:// Rupture dans 1 mois
            order = one_matiere_premiere.jour_restant <= 30;
            break;
          default:
            order = true
            break;
        }
        return text && order
      })
        .sort((a: any, b: any) => {
          return true
        }).reduce((cumul:any[],actu:any)=>{
          let copy=Object.assign({},actu)
          let is_index=cumul.findIndex((one:any)=>one.id_approvisionnement==actu.id_approvisionnement);
          if (is_index!==-1 && actu) {
            cumul[is_index].total_achat+=+actu.total_achat
            cumul[is_index].total_vente+=+actu.total_vente
            cumul[is_index].quantite_restante+=+actu.quantite_restante
          }else{
            copy.total_achat=+copy.total_achat;
            copy.total_vente=+copy.total_vente;
            copy.quantite_restante=+copy.quantite_restante;
            cumul.push(copy);
          }
          return cumul
        },[]);
      console.log("filter = ", this.filter)

    }
  }
}
