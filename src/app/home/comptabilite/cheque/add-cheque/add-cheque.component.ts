import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-add-cheque',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-cheque.component.html',
  styleUrl: './add-cheque.component.scss'
})
export class AddChequeComponent {
  reactiveForm_add_cheque !: FormGroup;
  submitted: boolean = false
  loading_add_cheque: boolean = false
  alert: any = {
    show: false,
    status: 1,
    message: "Opération éffectuée avec succés"
  }
  regex_key = `^(((0[1-9]|[1-3][0-9])|[20-31])\/(0[1-9]|1[0-2])\/(20[0-9][0-9]))$`
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_cheque = this.formBuilder.group({
      date: [moment().format("DD/MM/YYYY"), [Validators.required, Validators.pattern(this.regex_key)]],
      code: ["", [Validators.required, Validators.pattern("^[0-9]*$")]],
      nom: ["", Validators.required],
      cheque: ["", [Validators.required, Validators.pattern("^[0-9]*$")]],
      banque: ["", Validators.required],
      echeance: ["", [Validators.required, Validators.pattern(this.regex_key)]],
      montant: ["", [Validators.required, Validators.pattern("^[0-9]*$")]],
      facture: ["", Validators.required],
      date_encaissement: ["", [Validators.pattern(this.regex_key)]],
      observation: [""],
      commercial: ["", Validators.required],
      produit: [""],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_cheque.controls; }
  // validation du formulaire
  onSubmit_add_cheque() {
    this.submitted = true;
    console.log(this.reactiveForm_add_cheque.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_cheque.invalid) {
      console.log(this.f.date.errors)
      return;
    }
    var cheque = this.reactiveForm_add_cheque.value
    this.add_one_cheque(cheque)
  }
  // vider le formulaire
  onReset_add_cheque() {
    this.submitted = false;
    this.reactiveForm_add_cheque.setValue({
      date: moment().format("DD/MM/YYYY"),
      code: "",
      nom: "",
      cheque: "",
      banque: "",
      echeance: "",
      montant: "",
      facture: "",
      date_encaissement: "",
      observation: "",
      commercial: "",
      produit: "",
    });
  }
  add_one_cheque(cheque: any) {
    this.api.les_new_cheques.push(cheque)
    this.onReset_add_cheque()
  }
  add_all_cheque() {
    this.alert.show = false
    this.loading_add_cheque = true;
    this.api.taf_post("comptabilite_cheque/add_all", this.api.les_new_cheques, (reponse: any) => {
      this.loading_add_cheque = false;
      this.alert.show = true
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table cheque. Réponse= ", reponse);
        /* this.onReset_add_cheque() */
        this.activeModal.close(reponse)
        /* this.api.Swal_success('Opération éffectuée avec succés'); */
      } else {
        console.log("L\'opération sur la table cheque a échoué. Réponse= ", reponse);
        this.alert.status = -1
        this.alert.message = "L'opération a echoué"
      }
    }, (error: any) => {
      this.loading_add_cheque = false;
      this.alert.show = true
      this.alert.message = "L'opération a echoué! Merci de vérifier votre connexion!"
    })
  }
  input_change(event: any, input_name: string) {
    console.log(input_name, "input_change= ", event.target.value)
    let valeur = event.target.value
    if (input_name == "code" && valeur.length >= 8) {
      if (isNaN(valeur)) {
        alert("Le code du client est incorrect")
      } else {
        console.log("Code complet et correct, nous cherchons les factures correspondantes")
      }
    } else {

    }
  }
  input_enter(event: any, input_name: string) {
    console.log(input_name, "input_enter= ", event.target.value)
  }
}
