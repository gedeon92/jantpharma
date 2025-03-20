
  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
  import { ApiService } from '../../../service/api/api.service';
  import { CommonModule } from '@angular/common';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-edit-detail-livraison',
    standalone: true, // Composant autonome
    imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
    templateUrl: './edit-detail-livraison.component.html',
    styleUrls: ['./edit-detail-livraison.component.scss']
  })
  export class EditDetailLivraisonComponent {
    reactiveForm_edit_detail_livraison !: FormGroup;
    submitted: boolean = false
    loading_edit_detail_livraison: boolean = false
    @Input()
    detail_livraison_to_edit: any = {}
    form_details: any = {}
    loading_get_details_edit_detail_livraison_form = false
    constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { 
        
    }
    ngOnInit(): void {
        this.get_details_edit_detail_livraison_form()
        this.update_form(this.detail_livraison_to_edit)
    }
    // mise à jour du formulaire
    update_form(detail_livraison_to_edit:any) {
        this.reactiveForm_edit_detail_livraison = this.formBuilder.group({
            id_livraison : [detail_livraison_to_edit.id_livraison, Validators.required],
id_detail_approvisionnement : [detail_livraison_to_edit.id_detail_approvisionnement],
quantite : [detail_livraison_to_edit.quantite],
prix_ui : [detail_livraison_to_edit.prix_ui],
remise : [detail_livraison_to_edit.remise],
type_de_paiement : [detail_livraison_to_edit.type_de_paiement],
reference : [detail_livraison_to_edit.reference],
updated_at : [detail_livraison_to_edit.updated_at]
        });
    }
  
    // acces facile au champs de votre formulaire
    get f(): any { return this.reactiveForm_edit_detail_livraison .controls; }
    // validation du formulaire
    onSubmit_edit_detail_livraison() {
        this.submitted = true;
        console.log(this.reactiveForm_edit_detail_livraison.value)
        // stop here if form is invalid
        if (this.reactiveForm_edit_detail_livraison.invalid) {
            return;
        }
        var detail_livraison = this.reactiveForm_edit_detail_livraison.value
        this.edit_detail_livraison({
        condition:JSON.stringify({id_detail_livraison:this.detail_livraison_to_edit.id_detail_livraison}),
        data:JSON.stringify(detail_livraison)
        })
    }
    // vider le formulaire
    onReset_edit_detail_livraison() {
        this.submitted = false;
        this.reactiveForm_edit_detail_livraison.reset();
    }
    edit_detail_livraison(detail_livraison: any) {
        this.loading_edit_detail_livraison = true;
        this.api.taf_post("detail_livraison/edit", detail_livraison, (reponse: any) => {
            if (reponse.status) {
                this.activeModal.close(reponse)
                console.log("Opération effectuée avec succés sur la table detail_livraison. Réponse= ", reponse);
                //this.onReset_edit_detail_livraison()
                this.api.Swal_success("Opération éffectuée avec succés")
            } else {
                console.log("L'opération sur la table detail_livraison a échoué. Réponse= ", reponse);
                this.api.Swal_error("L'opération a echoué")
            }
            this.loading_edit_detail_livraison = false;
        }, (error: any) => {
            this.loading_edit_detail_livraison = false;
        })
    }
    get_details_edit_detail_livraison_form() {
        this.loading_get_details_edit_detail_livraison_form = true;
        this.api.taf_post("detail_livraison/get_form_details", {}, (reponse: any) => {
          if (reponse.status) {
            this.form_details = reponse.data
            console.log("Opération effectuée avec succés sur la table detail_livraison. Réponse= ", reponse);
          } else {
            console.log("L'opération sur la table detail_livraison a échoué. Réponse= ", reponse);
            this.api.Swal_error("L'opération a echoué")
          }
          this.loading_get_details_edit_detail_livraison_form = false;
        }, (error: any) => {
        this.loading_get_details_edit_detail_livraison_form = false;
      })
    }
  }
  