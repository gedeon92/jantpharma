
import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-caisse-depense',
  templateUrl: './add-caisse-depense.component.html',
  styleUrls: ['./add-caisse-depense.component.scss']
})
export class AddCaisseDepenseComponent {
  @Output()
  cb_add_caisse_depense = new EventEmitter()
  reactiveForm_add_caisse_depense !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_depense: boolean = false
  form_details: any = {}
  loading_get_details_add_caisse_depense_form = false
  @Input()session_courante_id:any;
  constructor(private formBuilder: FormBuilder, public api: ApiService,public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_caisse_depense_form()
    this.init_form()
    console.warn("input id_session",this.session_courante_id)
  }
  init_form() {
    this.reactiveForm_add_caisse_depense = this.formBuilder.group({
      montant: ["",[Validators.required, Validators.pattern(/^\d+$/)]],
      id_caisse_type_depense: ["",Validators.required],
      id_caisse_pv_caisse_2: [this.session_courante_id,Validators.required],
      date: [this.api.format_current_date().jma3, Validators.required],
      id_entreprise: [this.api.current_entreprise.id_entreprise],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_depense.controls; }
  // validation du formulaire
  onSubmit_add_caisse_depense() {
    this.submitted = true;
    console.log(this.reactiveForm_add_caisse_depense.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_caisse_depense.invalid) {
      return;
    }
    var caisse_depense = this.reactiveForm_add_caisse_depense.value
    this.add_caisse_depense(caisse_depense)
  }
  // vider le formulaire
  onReset_add_caisse_depense() {
    this.submitted = false;
    this.reactiveForm_add_caisse_depense.reset();
  }
  add_caisse_depense(caisse_depense: any) {
    this.loading_add_caisse_depense = true;
    this.api.taf_post("caisse_depense/add", caisse_depense, (reponse: any) => {
      this.loading_add_caisse_depense = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_depense. Réponse= ", reponse);
        this.onReset_add_caisse_depense()
        // alert("Opération éffectuée avec succés")
        this.api.Swal_success("Opération éffectuée avec succés")
        this.cb_add_caisse_depense.emit({
          status: true,
          caisse_depense: reponse.data
        })
        this.activeModal.close({
            status: true,
            caisse_depense: reponse.data
          });
      } else {
        console.log("L'opération sur la table caisse_depense a échoué. Réponse= ", reponse);
        // alert("L'opération a echoué")
        this.api.Swal_error("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_caisse_depense = false;
    })
  }

  get_details_add_caisse_depense_form() {
    this.loading_get_details_add_caisse_depense_form = true;
    this.api.taf_post("caisse_depense/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_depense. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_depense a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_depense_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_depense_form = false;
    })
  }
}
