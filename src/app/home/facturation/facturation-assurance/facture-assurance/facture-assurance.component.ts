import { Component, Input, OnChanges, OnInit, Renderer2, SimpleChanges } from '@angular/core';
import { ApiService } from '../../../../service/api/api.service';
import { ToWords } from 'to-words';

@Component({
  selector: 'app-facture-assurance',
  templateUrl: './facture-assurance.component.html',
  styleUrl: './facture-assurance.component.scss'
})
export class FactureAssuranceComponent implements OnInit,OnChanges{
  @Input() list!: any;
  @Input() assurance_infos!: any;
  @Input() stats!: any;
  @Input() filter!: any;

  selected_commande: any
  constructor(private renderer: Renderer2, public api: ApiService) { }
  ngOnInit(): void {

  }
  ngOnChanges(changes: any): void {
      if (changes.list.currentValue.length>0) {
        this.list=changes.list.currentValue;
        console.log("list = ", this.list)
      }
      if (changes.assurance_infos?.currentValue) {
        this.assurance_infos=changes.assurance_infos.currentValue;
        console.log("assurance = ", this.assurance_infos)
      }
      if (changes.stats.currentValue) {
        this.stats=changes.stats.currentValue;
        console.log("stats = ", this.stats)
      }
  }

  changeCssClassProperty() {
    // console.log("changeCssClassProperty")
    // // text ou contenu à cacher
    // const elements = document.querySelectorAll('.sans_cadre');
    // elements.forEach(element => {
    //   if (this.sans_cadre) {
    //     this.renderer.addClass(element, 'hidden-important');
    //   } else {
    //     this.renderer.removeClass(element, 'hidden-important');
    //   }
    // });
    // // bordure à cacher
    // const elements2 = document.querySelectorAll('.sans_bordure');
    // elements2.forEach(element => {
    //   this.renderer.setStyle(element, 'border-color', this.sans_cadre ? 'white' : "black");
    // });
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
