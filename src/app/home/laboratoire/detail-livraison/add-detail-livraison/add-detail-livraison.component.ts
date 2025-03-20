
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-detail-livraison',
  standalone: true, // Composant autonome
  imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
  templateUrl: './add-detail-livraison.component.html',
  styleUrls: ['./add-detail-livraison.component.scss']
})
export class AddDetailLivraisonComponent {
  reactiveForm_add_detail_livraison !: FormGroup;
  submitted:boolean=false
  loading_add_detail_livraison :boolean=false
  form_details: any = {}
  loading_get_details_add_detail_livraison_form = false
  constructor(private formBuilder: FormBuilder,public api:ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
      this.get_details_add_detail_livraison_form()
      this.init_form()
  }
  init_form() {
      this.reactiveForm_add_detail_livraison  = this.formBuilder.group({
          id_livraison: ["", Validators.required],
id_detail_approvisionnement: [""],
quantite: [""],
prix_ui: [""],
remise: [""],
type_de_paiement: [""],
reference: [""],
updated_at: [""]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_detail_livraison .controls; }
  // validation du formulaire
  onSubmit_add_detail_livraison () {
      this.submitted = true;
      console.log(this.reactiveForm_add_detail_livraison .value)
      // stop here if form is invalid
      if (this.reactiveForm_add_detail_livraison .invalid) {
          return;
      }
      var detail_livraison =this.reactiveForm_add_detail_livraison .value
      this.add_detail_livraison (detail_livraison )
  }
  // vider le formulaire
  onReset_add_detail_livraison () {
      this.submitted = false;
      this.reactiveForm_add_detail_livraison .reset();
  }
  add_detail_livraison(detail_livraison: any) {
      this.loading_add_detail_livraison = true;
      this.api.taf_post("detail_livraison/add", detail_livraison, (reponse: any) => {
      this.loading_add_detail_livraison = false;
      if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table detail_livraison. Réponse= ", reponse);
          this.onReset_add_detail_livraison()
          this.api.Swal_success("Opération éffectuée avec succés")
          this.activeModal.close(reponse)
      } else {
          console.log("L'opération sur la table detail_livraison a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
        this.loading_add_detail_livraison = false;
    })
  }
  
  get_details_add_detail_livraison_form() {
      this.loading_get_details_add_detail_livraison_form = true;
      this.api.taf_post("detail_livraison/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table detail_livraison. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table detail_livraison a échoué. Réponse= ", reponse);
          this.api.Swal_error("L'opération a echoué")
        }
        this.loading_get_details_add_detail_livraison_form = false;
      }, (error: any) => {
      this.loading_get_details_add_detail_livraison_form = false;
    })
  }
}
