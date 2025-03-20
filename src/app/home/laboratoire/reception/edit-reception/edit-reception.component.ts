
  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
  import { ApiService } from '../../../service/api/api.service';
  import { CommonModule } from '@angular/common';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-edit-reception',
    standalone: true, // Composant autonome
    imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
    templateUrl: './edit-reception.component.html',
    styleUrls: ['./edit-reception.component.scss']
  })
  export class EditReceptionComponent {
    reactiveForm_edit_reception !: FormGroup;
    submitted: boolean = false
    loading_edit_reception: boolean = false
    @Input()
    reception_to_edit: any = {}
    form_details: any = {}
    loading_get_details_edit_reception_form = false
    constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { 
        
    }
    ngOnInit(): void {
        this.get_details_edit_reception_form()
        this.update_form(this.reception_to_edit)
    }
    // mise à jour du formulaire
    update_form(reception_to_edit:any) {
        this.reactiveForm_edit_reception = this.formBuilder.group({
            id_approvisionnement : [reception_to_edit.id_approvisionnement],
date : [reception_to_edit.date, Validators.required],
updated_at : [reception_to_edit.updated_at, Validators.required]
        });
    }
  
    // acces facile au champs de votre formulaire
    get f(): any { return this.reactiveForm_edit_reception .controls; }
    // validation du formulaire
    onSubmit_edit_reception() {
        this.submitted = true;
        console.log(this.reactiveForm_edit_reception.value)
        // stop here if form is invalid
        if (this.reactiveForm_edit_reception.invalid) {
            return;
        }
        var reception = this.reactiveForm_edit_reception.value
        this.edit_reception({
        condition:JSON.stringify({id_reception:this.reception_to_edit.id_reception}),
        data:JSON.stringify(reception)
        })
    }
    // vider le formulaire
    onReset_edit_reception() {
        this.submitted = false;
        this.reactiveForm_edit_reception.reset();
    }
    edit_reception(reception: any) {
        this.loading_edit_reception = true;
        this.api.taf_post("reception/edit", reception, (reponse: any) => {
            if (reponse.status) {
                this.activeModal.close(reponse)
                console.log("Opération effectuée avec succés sur la table reception. Réponse= ", reponse);
                //this.onReset_edit_reception()
                this.api.Swal_success("Opération éffectuée avec succés")
            } else {
                console.log("L'opération sur la table reception a échoué. Réponse= ", reponse);
                this.api.Swal_error("L'opération a echoué")
            }
            this.loading_edit_reception = false;
        }, (error: any) => {
            this.loading_edit_reception = false;
        })
    }
    get_details_edit_reception_form() {
        this.loading_get_details_edit_reception_form = true;
        this.api.taf_post("reception/get_form_details", {}, (reponse: any) => {
          if (reponse.status) {
            this.form_details = reponse.data
            console.log("Opération effectuée avec succés sur la table reception. Réponse= ", reponse);
          } else {
            console.log("L'opération sur la table reception a échoué. Réponse= ", reponse);
            this.api.Swal_error("L'opération a echoué")
          }
          this.loading_get_details_edit_reception_form = false;
        }, (error: any) => {
        this.loading_get_details_edit_reception_form = false;
      })
    }
  }
  