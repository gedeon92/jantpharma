
  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
  import { ApiService } from '../../../service/api/api.service';
  import { CommonModule } from '@angular/common';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-edit-detail-reception',
    standalone: true, // Composant autonome
    imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
    templateUrl: './edit-detail-reception.component.html',
    styleUrls: ['./edit-detail-reception.component.scss']
  })
  export class EditDetailReceptionComponent {
    reactiveForm_edit_detail_reception !: FormGroup;
    submitted: boolean = false
    loading_edit_detail_reception: boolean = false
    @Input()
    detail_reception_to_edit: any = {}
    form_details: any = {}
    loading_get_details_edit_detail_reception_form = false
    constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { 
        
    }
    ngOnInit(): void {
        this.get_details_edit_detail_reception_form()
        this.update_form(this.detail_reception_to_edit)
    }
    // mise à jour du formulaire
    update_form(detail_reception_to_edit:any) {
        this.reactiveForm_edit_detail_reception = this.formBuilder.group({
            id_matiere_premiere : [detail_reception_to_edit.id_matiere_premiere],
id_reception : [detail_reception_to_edit.id_reception, Validators.required],
quantite : [detail_reception_to_edit.quantite],
prix_unitaire : [detail_reception_to_edit.prix_unitaire],
prix_unitaire_devise : [detail_reception_to_edit.prix_unitaire_devise],
date_peremption : [detail_reception_to_edit.date_peremption]
        });
    }
  
    // acces facile au champs de votre formulaire
    get f(): any { return this.reactiveForm_edit_detail_reception .controls; }
    // validation du formulaire
    onSubmit_edit_detail_reception() {
        this.submitted = true;
        console.log(this.reactiveForm_edit_detail_reception.value)
        // stop here if form is invalid
        if (this.reactiveForm_edit_detail_reception.invalid) {
            return;
        }
        var detail_reception = this.reactiveForm_edit_detail_reception.value
        this.edit_detail_reception({
        condition:JSON.stringify({id_detail_reception:this.detail_reception_to_edit.id_detail_reception}),
        data:JSON.stringify(detail_reception)
        })
    }
    // vider le formulaire
    onReset_edit_detail_reception() {
        this.submitted = false;
        this.reactiveForm_edit_detail_reception.reset();
    }
    edit_detail_reception(detail_reception: any) {
        this.loading_edit_detail_reception = true;
        this.api.taf_post("detail_reception/edit", detail_reception, (reponse: any) => {
            if (reponse.status) {
                this.activeModal.close(reponse)
                console.log("Opération effectuée avec succés sur la table detail_reception. Réponse= ", reponse);
                //this.onReset_edit_detail_reception()
                this.api.Swal_success("Opération éffectuée avec succés")
            } else {
                console.log("L'opération sur la table detail_reception a échoué. Réponse= ", reponse);
                this.api.Swal_error("L'opération a echoué")
            }
            this.loading_edit_detail_reception = false;
        }, (error: any) => {
            this.loading_edit_detail_reception = false;
        })
    }
    get_details_edit_detail_reception_form() {
        this.loading_get_details_edit_detail_reception_form = true;
        this.api.taf_post("detail_reception/get_form_details", {}, (reponse: any) => {
          if (reponse.status) {
            this.form_details = reponse.data
            console.log("Opération effectuée avec succés sur la table detail_reception. Réponse= ", reponse);
          } else {
            console.log("L'opération sur la table detail_reception a échoué. Réponse= ", reponse);
            this.api.Swal_error("L'opération a echoué")
          }
          this.loading_get_details_edit_detail_reception_form = false;
        }, (error: any) => {
        this.loading_get_details_edit_detail_reception_form = false;
      })
    }
  }
  