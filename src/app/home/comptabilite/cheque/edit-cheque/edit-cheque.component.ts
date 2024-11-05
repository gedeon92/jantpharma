import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import moment from 'moment';
import { ApiService } from '../../../../service/api/api.service';
import { CommonModule } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-cheque',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-cheque.component.html',
  styleUrl: './edit-cheque.component.scss'
})
export class EditChequeComponent {
  reactiveForm_edit_cheque !: FormGroup;
  submitted: boolean = false
  loading_edit_cheque: boolean = false
  alert: any = {
    show: false,
    status: 1,
    message: "Opération éffectuée avec succés"
  }
  regex_key = `^(((0[1-9]|[1-3][0-9])|[20-31])\/(0[1-9]|1[0-2])\/(20[0-9][0-9]))$`
  @Input()
  un_cheque: any = undefined
  hasChange = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.update_form(this.un_cheque)
  }
  init_form() {
    this.reactiveForm_edit_cheque = this.formBuilder.group({
      date: ["", [Validators.required, Validators.pattern(this.regex_key)]],
      code: ["", [Validators.required]],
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
  onCreateGroupFormValueChange() {
    const initialValue = this.reactiveForm_edit_cheque.value
    this.reactiveForm_edit_cheque.valueChanges.subscribe(value => {
      this.hasChange = Object.keys(initialValue).some(key => this.reactiveForm_edit_cheque.value[key] != initialValue[key])
    });
  }
  update_form(cheque_to_edit: any) {
    this.submitted = true
    this.reactiveForm_edit_cheque = this.formBuilder.group({
      date: [cheque_to_edit?.date || "", [Validators.required, Validators.pattern(this.regex_key)]],
      code: [cheque_to_edit?.code || "", [Validators.required]],
      nom: [cheque_to_edit?.nom || "", [Validators.required]],
      cheque: [cheque_to_edit?.cheque || "", [Validators.required, Validators.pattern("^[0-9]*$")]],
      banque: [cheque_to_edit?.banque || "", [Validators.required]],
      echeance: [cheque_to_edit?.echeance || "", [Validators.required, Validators.pattern(this.regex_key)]],
      montant: [cheque_to_edit?.montant || "", [Validators.required, Validators.pattern("^[0-9]*$")]],
      facture: [cheque_to_edit?.facture || "", [Validators.required]],
      date_encaissement: [cheque_to_edit?.date_encaissement || "", [Validators.pattern(this.regex_key)]],
      observation: [cheque_to_edit?.observation || ""],
      commercial: [cheque_to_edit?.commercial || "", [Validators.required]],
      produit: [cheque_to_edit?.produit || ""],
    });
    this.onCreateGroupFormValueChange()
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_cheque.controls; }
  // validation du formulaire
  onSubmit_edit_cheque() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_cheque.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_cheque.invalid) {
      console.log(this.f.date.errors)
      return;
    }
    var cheque = this.reactiveForm_edit_cheque.value
    this.edit_cheque({
      condition: JSON.stringify({ id_cheque: this.un_cheque.id_cheque }),
      data: JSON.stringify(cheque)
    })
  }
  // vider le formulaire
  onReset_edit_cheque() {
    this.submitted = false;
    this.reactiveForm_edit_cheque.setValue({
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
  edit_cheque(params: any) {
    this.alert.show = false
    this.loading_edit_cheque = true;
    this.api.taf_post("comptabilite_cheque/edit", params, (reponse: any) => {
      this.loading_edit_cheque = false;
      this.alert.show = true
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table cheque. Réponse= ", reponse);
        /* this.onReset_edit_cheque() */
        /* this.api.Swal_success('Opération éffectuée avec succés'); */
        this.alert.status = 1
        this.alert.message = "Opération éffectuée avec succés"
        let right_cheque = { ...this.un_cheque, ...params.cheque };
        this.activeModal.close({
          status: true,
          data: right_cheque
        })
      } else {
        console.log("L\'opération sur la table cheque a échoué. Réponse= ", reponse);
        this.alert.status = -1
        this.alert.message = "L'opération a echoué"
      }
    }, (error: any) => {
      this.loading_edit_cheque = false;
      this.alert.show = true
      this.alert.message = "L'opération a echoué! Merci de vérifier votre connexion!"
    })
  }
  input_change(event: any, input_name: string) {
    console.log(input_name, "input_change= ", event.target.value)
  }
  input_enter(event: any, input_name: string) {
    console.log(input_name, "input_enter= ", event.target.value)
  }
}
