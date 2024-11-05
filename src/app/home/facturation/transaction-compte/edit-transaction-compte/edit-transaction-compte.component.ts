
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
@Component({
  selector: 'app-edit-transaction-compte',
  templateUrl: './edit-transaction-compte.component.html',
  styleUrls: ['./edit-transaction-compte.component.scss']
})
export class EditTransactionCompteComponent {
  reactiveForm_edit_transaction_compte !: FormGroup;
  submitted: boolean = false
  loading_edit_transaction_compte: boolean = false
  @Input()
  transaction_compte_to_edit: any = {}
  @Output()
  cb_edit_transaction_compte=new EventEmitter()
  form_details: any = {}
  loading_get_details_add_transaction_compte_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService) { 
      
  }
  ngOnInit(): void {
      this.get_details_add_transaction_compte_form()
      this.update_form(this.transaction_compte_to_edit)
  }
  // mise à jour du formulaire
  update_form(transaction_compte_to_edit:any) {
      this.reactiveForm_edit_transaction_compte = this.formBuilder.group({
          type : [transaction_compte_to_edit.type],
id_compte : [transaction_compte_to_edit.id_compte],
montant : [transaction_compte_to_edit.montant]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_transaction_compte .controls; }
  // validation du formulaire
  onSubmit_edit_transaction_compte() {
      this.submitted = true;
      console.log(this.reactiveForm_edit_transaction_compte.value)
      // stop here if form is invalid
      if (this.reactiveForm_edit_transaction_compte.invalid) {
          return;
      }
      var transaction_compte = this.reactiveForm_edit_transaction_compte.value
      this.edit_transaction_compte({
      condition:JSON.stringify({id_transaction_compte:this.transaction_compte_to_edit.id_transaction_compte}),
      data:JSON.stringify(transaction_compte)
      })
  }
  // vider le formulaire
  onReset_edit_transaction_compte() {
      this.submitted = false;
      this.reactiveForm_edit_transaction_compte.reset();
  }
  edit_transaction_compte(transaction_compte: any) {
      this.loading_edit_transaction_compte = true;
      this.api.taf_post("transaction_compte/edit", transaction_compte, (reponse: any) => {
          if (reponse.status) {
              this.cb_edit_transaction_compte.emit({
                  new_data:JSON.parse(transaction_compte.data)
              })
              console.log("Opération effectuée avec succés sur la table transaction_compte. Réponse= ", reponse);
              this.onReset_edit_transaction_compte()
              alert("Opération effectuée avec succés sur la table transaction_compte")
          } else {
              console.log("L'opération sur la table transaction_compte a échoué. Réponse= ", reponse);
              alert("L'opération a echoué")
          }
          this.loading_edit_transaction_compte = false;
      }, (error: any) => {
          this.loading_edit_transaction_compte = false;
      })
  }
  get_details_add_transaction_compte_form() {
      this.loading_get_details_add_transaction_compte_form = true;
      this.api.taf_post("transaction_compte/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table transaction_compte. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table transaction_compte a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_transaction_compte_form = false;
      }, (error: any) => {
      this.loading_get_details_add_transaction_compte_form = false;
    })
  }
}
