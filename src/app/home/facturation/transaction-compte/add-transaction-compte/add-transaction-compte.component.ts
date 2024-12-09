
import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-transaction-compte',
  templateUrl: './add-transaction-compte.component.html',
  styleUrls: ['./add-transaction-compte.component.scss'],
})
export class AddTransactionCompteComponent {
  @Input()
  id_compte: any
  reactiveForm_add_transaction_compte !: FormGroup;
  submitted: boolean = false
  formattedMontant: string = '';
  loading_add_transaction_compte: boolean = false
  form_details: any = {}
  loading_get_details_add_transaction_compte_form = false
  transactionType: string | null = null;
  paiement=1;
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_transaction_compte_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_transaction_compte = this.formBuilder.group({
      type: ["depot", Validators.required],
      id_compte: [this.id_compte],
      montant: ["", Validators.required],
      id_mode_de_paiement: ["", Validators.required],
      designation : [""]
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_transaction_compte.controls; }
  // validation du formulaire
  onSubmit_add_transaction_compte() {
    this.submitted = true;
    console.log(this.reactiveForm_add_transaction_compte.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_transaction_compte.invalid) {
      return;
    }
    var transaction_compte = this.reactiveForm_add_transaction_compte.value
    console.log("transaction_compte", transaction_compte)
    this.add_transaction_compte(transaction_compte)
  }
  // vider le formulaire
  onReset_add_transaction_compte() {
    this.submitted = false;
    this.reactiveForm_add_transaction_compte.reset();
  }
  add_transaction_compte(transaction_compte: any) {
    this.loading_add_transaction_compte = true;
    this.api.taf_post("transaction_compte/add", transaction_compte, (reponse: any) => {
      this.loading_add_transaction_compte = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table transaction_compte. Réponse= ", reponse);
        this.onReset_add_transaction_compte()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
        })
      } else {
        console.log("L'opération sur la table transaction_compte a échoué. Réponse= ", reponse);
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_transaction_compte = false;
    })
  }
  onTypeChange(event: any) {
    this.transactionType = event.value;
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
  onMontantChange(event: any) {
    let value = event.target.value
    const cleanValue = value.replace(/\D/g, '');
    this.formattedMontant = this.formatNumber(cleanValue);
    this.reactiveForm_add_transaction_compte.patchValue({ montant: cleanValue });
  }

  formatNumber(value: string): string {
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
}
