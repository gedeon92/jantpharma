
  import { Component, EventEmitter, Input, Output } from '@angular/core';
  import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
  import { ApiService } from '../../../service/api/api.service';
  import { CommonModule } from '@angular/common';
  import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
  @Component({
    selector: 'app-edit-livraison',
    standalone: true, // Composant autonome
    imports: [CommonModule, ReactiveFormsModule], // Dépendances importées
    templateUrl: './edit-livraison.component.html',
    styleUrls: ['./edit-livraison.component.scss']
  })
  export class EditLivraisonComponent {
    reactiveForm_edit_livraison !: FormGroup;
    submitted: boolean = false
    loading_edit_livraison: boolean = false
    @Input()
    livraison_to_edit: any = {}
    form_details: any = {}
    loading_get_details_edit_livraison_form = false
    constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { 
        
    }
    ngOnInit(): void {
        this.get_details_edit_livraison_form()
        this.update_form(this.livraison_to_edit)
    }
    // mise à jour du formulaire
    update_form(livraison_to_edit:any) {
        this.reactiveForm_edit_livraison = this.formBuilder.group({
            id_commande : [livraison_to_edit.id_commande],
date : [livraison_to_edit.date, Validators.required],
updated_at : [livraison_to_edit.updated_at, Validators.required]
        });
    }
  
    // acces facile au champs de votre formulaire
    get f(): any { return this.reactiveForm_edit_livraison .controls; }
    // validation du formulaire
    onSubmit_edit_livraison() {
        this.submitted = true;
        console.log(this.reactiveForm_edit_livraison.value)
        // stop here if form is invalid
        if (this.reactiveForm_edit_livraison.invalid) {
            return;
        }
        var livraison = this.reactiveForm_edit_livraison.value
        this.edit_livraison({
        condition:JSON.stringify({id_livraison:this.livraison_to_edit.id_livraison}),
        data:JSON.stringify(livraison)
        })
    }
    // vider le formulaire
    onReset_edit_livraison() {
        this.submitted = false;
        this.reactiveForm_edit_livraison.reset();
    }
    edit_livraison(livraison: any) {
        this.loading_edit_livraison = true;
        this.api.taf_post("livraison/edit", livraison, (reponse: any) => {
            if (reponse.status) {
                this.activeModal.close(reponse)
                console.log("Opération effectuée avec succés sur la table livraison. Réponse= ", reponse);
                //this.onReset_edit_livraison()
                this.api.Swal_success("Opération éffectuée avec succés")
            } else {
                console.log("L'opération sur la table livraison a échoué. Réponse= ", reponse);
                this.api.Swal_error("L'opération a echoué")
            }
            this.loading_edit_livraison = false;
        }, (error: any) => {
            this.loading_edit_livraison = false;
        })
    }
    get_details_edit_livraison_form() {
        this.loading_get_details_edit_livraison_form = true;
        this.api.taf_post("livraison/get_form_details", {}, (reponse: any) => {
          if (reponse.status) {
            this.form_details = reponse.data
            console.log("Opération effectuée avec succés sur la table livraison. Réponse= ", reponse);
          } else {
            console.log("L'opération sur la table livraison a échoué. Réponse= ", reponse);
            this.api.Swal_error("L'opération a echoué")
          }
          this.loading_get_details_edit_livraison_form = false;
        }, (error: any) => {
        this.loading_get_details_edit_livraison_form = false;
      })
    }
  }
  