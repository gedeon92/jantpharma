import { Component, Input, Renderer2, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../../service/api/api.service';
import { ToWords } from 'to-words';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { LaboratoireService } from '../../../../service/laboratoire/laboratoire.service';
@Component({
  selector: 'app-facture',
  standalone: true,
  imports: [ReactiveFormsModule, NgSelectModule, CommonModule],
  templateUrl: './facture.component.html',
  styleUrl: './facture.component.scss'
})
export class FactureComponent {

  @Input()
  selected_commande: any
  @Input()
  sans_cadre = true
  @Input()
  sans_prix = true
  stats: any = {
    total: 0,
    montant_htva:0,
    montant_tva:0,
    montant_ttc:0
  }
  constructor(private renderer: Renderer2, public api: LaboratoireService, public api1:ApiService) { }
  ngOnChanges(changes: SimpleChanges): void {
    console.log("changes = ", changes)
    if (changes["sans_cadre"]) {
      this.sans_cadre = changes["sans_cadre"]["currentValue"]
      this.changeCssClassProperty();
    }
    if (changes["selected_commande"] && changes["selected_commande"]["currentValue"]) {
      this.selected_commande = changes["selected_commande"]["currentValue"]
      console.log("this.selected_commande on bon-de-livraison = ", this.selected_commande)
      this.stats.montant_htva = this.selected_commande.les_details.reduce((res: number, actu: any) => {
        res +=  actu.prix_ui * actu.quantite
        return res
      }, 0)

      this.stats.montant_htva = (this.selected_commande.reduction)? this.stats.montant_htva - (this.stats.montant_htva * (this.selected_commande.taux_de_reduction/100) ) : this.stats.montant_htva

      this.stats.montant_tva = this.selected_commande.les_details.reduce((res: number, actu: any) => {
        res += (actu.tva)? (actu.prix_ui * actu.quantite* 0.18) : 0
        return res
      }, 0)


      this.stats.montant_ttc = this.stats.montant_htva+this.stats.montant_tva;
    }
    // if (changes["bordeareau_infos"]) {
    //   this.stats.total = this.bordeareau_infos?.reduce((res: number, actu: any) => {
    //     res += actu.prix_ui * actu.quantite_livre
    //     return res
    //   }, 0)
    // }
  }

  changeCssClassProperty() {
    console.log("changeCssClassProperty")
    // text ou contenu à cacher
    const elements = document.querySelectorAll('.sans_cadre');
    elements.forEach(element => {
      if (this.sans_cadre) {
        this.renderer.addClass(element, 'hidden-important');
      } else {
        this.renderer.removeClass(element, 'hidden-important');
      }
    });
    // bordure à cacher
    const elements2 = document.querySelectorAll('.sans_bordure');
    elements2.forEach(element => {
      this.renderer.setStyle(element, 'border-color', this.sans_cadre ? 'white' : "black");
    });
  }

  number_to_words(number: any) {//la fonction qui écrit les chiffres en lettres
    const toWords = new ToWords(
      {
        localeCode: 'fr-FR',
      }
    );
    return toWords.convert(number);
  }

  generate_facture_id(facture_id: any) {
    return facture_id.toString().padStart(4, '0');
  }
}
