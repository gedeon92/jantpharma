
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-caisse-caisse',
  templateUrl: './add-caisse-caisse.component.html',
  styleUrls: ['./add-caisse-caisse.component.scss']
})
export class AddCaisseCaisseComponent {
  @Output()
  cb_add_caisse_caisse = new EventEmitter()
  reactiveForm_add_caisse_caisse !: FormGroup;
  submitted: boolean = false
  loading_add_caisse_caisse: boolean = false
  form_details: any = {}
  loading_get_details_add_caisse_caisse_form = false
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_caisse_caisse = this.formBuilder.group({
      libelle: ["",Validators.required],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_caisse_caisse.controls; }
  // validation du formulaire
  onSubmit_add_caisse_caisse() {
    this.submitted = true;
    console.log(this.reactiveForm_add_caisse_caisse.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_caisse_caisse.invalid) {
      return;
    }
    var caisse_caisse = this.reactiveForm_add_caisse_caisse.value
    caisse_caisse.id_utilisateur_entreprise = this.api.current_entreprise.id_utilisateur_entreprise
    this.add_caisse_caisse(caisse_caisse)
  }
  // vider le formulaire
  onReset_add_caisse_caisse() {
    this.submitted = false;
    this.reactiveForm_add_caisse_caisse.reset();
  }
  add_caisse_caisse(caisse_caisse: any) {
    this.loading_add_caisse_caisse = true;
    this.api.taf_post("caisse_caisse/add", caisse_caisse, (reponse: any) => {
      this.loading_add_caisse_caisse = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
        this.onReset_add_caisse_caisse()
        this.api.Swal_success("Opération éffectuée avec succés")
        this.activeModal.close({
          status: true,
        })
        this.cb_add_caisse_caisse.emit({
          status: true,
          caisse_caisse: reponse.data
        })
      } else {
        console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
    }, (error: any) => {
      this.loading_add_caisse_caisse = false;
    })
  }

  get_details_add_caisse_caisse_form() {
    this.loading_get_details_add_caisse_caisse_form = true;
    this.api.taf_post("caisse_caisse/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table caisse_caisse. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table caisse_caisse a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_caisse_caisse_form = false;
    }, (error: any) => {
      this.loading_get_details_add_caisse_caisse_form = false;
    })
  }
}
