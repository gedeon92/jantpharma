
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-caisse-session',
  templateUrl: './add-caisse-session.component.html',
  styleUrls: ['./add-caisse-session.component.scss']
})
export class AddCaisseSessionComponent {
  @Output()
  cb_add_caisse_session = new EventEmitter()
  reactiveForm_add_caisse_session !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_session: boolean = false
  form_details: any = {}
  loading_get_details_add_caisse_session_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_caisse_session = this.formBuilder.group({
      titre: ["", Validators.required],
      description: ["", Validators.required],
      date_debut: ["", Validators.required],
      date_fin: ["", Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_session.controls; }
  // validation du formulaire
  onSubmit_add_caisse_session() {
    this.submitted = true;
    console.log(this.reactiveForm_add_caisse_session.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_caisse_session.invalid) {
      return;
    }
    var caisse_session = this.reactiveForm_add_caisse_session.value
    caisse_session.id_utilisateur_entreprise = this.api.current_entreprise.id_utilisateur_entreprise
    this.add_caisse_session(caisse_session)
  }
  // vider le formulaire
  onReset_add_caisse_session() {
    this.submitted = false;
    this.reactiveForm_add_caisse_session.reset();
  }
  add_caisse_session(caisse_session: any) {
    this.loading_add_caisse_session = true;
    this.api.taf_post("caisse_session/add", caisse_session, (reponse: any) => {
      this.loading_add_caisse_session = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
        this.onReset_add_caisse_session()
        this.api.Swal_success('Opération éffectuée avec succés');
        this.activeModal.close({
          status: true
        })
        this.cb_add_caisse_session.emit({
          status: true,
          caisse_session: reponse.data
        })
      } else {
        console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_caisse_session = false;
    })
  }

  get_details_add_caisse_session_form() {
    this.loading_get_details_add_caisse_session_form = true;
    this.api.taf_post("caisse_session/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_session. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_session a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_session_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_session_form = false;
    })
  }
}
