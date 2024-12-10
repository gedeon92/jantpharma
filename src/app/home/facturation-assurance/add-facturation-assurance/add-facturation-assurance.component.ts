
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
@Component({
  selector: 'app-add-facturation-assurance',
  templateUrl: './add-facturation-assurance.component.html',
  styleUrls: ['./add-facturation-assurance.component.scss']
})
export class AddFacturationAssuranceComponent {
  @Output()
  cb_add_facturation_assurance=new EventEmitter()
  reactiveForm_add_facturation_assurance !: FormGroup;
  submitted:boolean=false
  loading_add_facturation_assurance :boolean=false
  form_details: any = {}
  loading_get_details_add_facturation_assurance_form = false
  constructor(private formBuilder: FormBuilder,public api:ApiService) { }

  ngOnInit(): void {
      this.get_details_add_facturation_assurance_form()
      this.init_form()
  }
  init_form() {
      this.reactiveForm_add_facturation_assurance  = this.formBuilder.group({
          libelle: [""],
id_entreprise: ["", Validators.required]
      });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_facturation_assurance .controls; }
  // validation du formulaire
  onSubmit_add_facturation_assurance () {
      this.submitted = true;
      console.log(this.reactiveForm_add_facturation_assurance .value)
      // stop here if form is invalid
      if (this.reactiveForm_add_facturation_assurance .invalid) {
          return;
      }
      var facturation_assurance =this.reactiveForm_add_facturation_assurance .value
      this.add_facturation_assurance (facturation_assurance )
  }
  // vider le formulaire
  onReset_add_facturation_assurance () {
      this.submitted = false;
      this.reactiveForm_add_facturation_assurance .reset();
  }
  add_facturation_assurance(facturation_assurance: any) {
      this.loading_add_facturation_assurance = true;
      this.api.taf_post("facturation_assurance/add", facturation_assurance, (reponse: any) => {
      this.loading_add_facturation_assurance = false;
      if (reponse.status) {
          console.log("Opération effectuée avec succés sur la table facturation_assurance. Réponse= ", reponse);
          this.onReset_add_facturation_assurance()
          alert("Opération éffectuée avec succés")
          this.cb_add_facturation_assurance.emit({
            status:true,
            facturation_assurance:reponse.data
          })
      } else {
          console.log("L'opération sur la table facturation_assurance a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
      }
    }, (error: any) => {
        this.loading_add_facturation_assurance = false;
    })
  }
  
  get_details_add_facturation_assurance_form() {
      this.loading_get_details_add_facturation_assurance_form = true;
      this.api.taf_post("facturation_assurance/get_form_details", {}, (reponse: any) => {
        if (reponse.status) {
          this.form_details = reponse.data
          console.log("Opération effectuée avec succés sur la table facturation_assurance. Réponse= ", reponse);
        } else {
          console.log("L'opération sur la table facturation_assurance a échoué. Réponse= ", reponse);
          alert("L'opération a echoué")
        }
        this.loading_get_details_add_facturation_assurance_form = false;
      }, (error: any) => {
      this.loading_get_details_add_facturation_assurance_form = false;
    })
  }
}
