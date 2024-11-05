import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from '../../../../service/api/api.service';

@Component({
  selector: 'app-cloture',
  standalone: true,
  imports: [],
  templateUrl: './cloture.component.html',
  styleUrl: './cloture.component.scss'
})
export class ClotureComponent implements OnInit {
  @Input()
  one_pv : any = {}
  loading_get_details_add_caisse_pv_caisse_2_form: boolean = false
  form_details: any = {}
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { 

  }
  ngOnInit(): void {
    this.get_details_add_caisse_pv_caisse_2_form()
    console.log("one_pv",this.one_pv)
  }
  get_details_add_caisse_pv_caisse_2_form() {
    let params : any = {
      "id_entreprise" : this.api.current_entreprise.id_entreprise,
      "id_utilisateur" : this.api.current_entreprise.id_utilisateur,
      "jour" : this.one_pv.jour
    }
    this.loading_get_details_add_caisse_pv_caisse_2_form = true;
    this.api.taf_post("caisse_pv_caisse_2/get_form_details_2", params, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_pv_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_pv_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_pv_caisse_2_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_pv_caisse_2_form = false;
    })
  }
}
