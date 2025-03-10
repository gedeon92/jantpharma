
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-edit-entreprise',
  templateUrl: './edit-entreprise.component.html',
  styleUrls: ['./edit-entreprise.component.scss']
})
export class EditEntrepriseComponent {
  reactiveForm_edit_entreprise !: FormGroup;
  submitted: boolean = false
  loading_edit_entreprise: boolean = false
  @Input()
  entreprise_to_edit: any = {}
  @Output()
  cb_edit_entreprise = new EventEmitter()
  form_details: any = {}
  loading_get_details_edit_entreprise_form = false
  form_files: any = {};
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) {

  }
  ngOnInit(): void {
    this.get_details_add_entreprise_form()
    this.update_form(this.entreprise_to_edit)
  }
  // mise à jour du formulaire
  update_form(entreprise_to_edit: any) {
    this.reactiveForm_edit_entreprise = this.formBuilder.group({
      nom: [entreprise_to_edit.nom, Validators.required],
      logo_entreprise: [entreprise_to_edit.logo_entreprise],
      ninea: [entreprise_to_edit.ninea, Validators.required],
      adresse: [entreprise_to_edit.adresse, Validators.required],
      contact: [entreprise_to_edit.contact, Validators.required],
      email: [entreprise_to_edit.email],
      registre_commerce: [entreprise_to_edit.registre_commerce],
      // nom_entreprise_donneur_ordre: [entreprise_to_edit.nom_entreprise_donneur_ordre],
      // logo_entreprise_donneur_ordre: [entreprise_to_edit.logo_entreprise_donneur_ordre],
      id_type_entreprise: [entreprise_to_edit.id_type_entreprise],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_edit_entreprise.controls; }
  // validation du formulaire
  onSubmit_edit_entreprise() {
    this.submitted = true;
    console.log(this.reactiveForm_edit_entreprise.value)
    // stop here if form is invalid
    if (this.reactiveForm_edit_entreprise.invalid) {
      return;
    }
    var entreprise = this.reactiveForm_edit_entreprise.value
    this.edit_entreprise({
      condition: JSON.stringify({ id_entreprise: this.entreprise_to_edit.id_entreprise }),
      data: JSON.stringify(entreprise)
    })
  }
  // vider le formulaire
  onReset_edit_entreprise() {
    this.submitted = false;
    this.reactiveForm_edit_entreprise.reset();
  }
  edit_entreprise(entreprise: any) {
    this.loading_edit_entreprise = true;
    this.api.taf_post_with_files("entreprise/edit", entreprise, this.form_files, (reponse: any) => {
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table entreprise. Réponse= ", reponse);
        this.onReset_edit_entreprise()
        this.activeModal.close({
          status : true
        })
        alert("Opération effectuée avec succés")
      } else {
        console.log("L'opération sur la table entreprise a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_edit_entreprise = false;
    }, (error: any) => {
      this.loading_edit_entreprise = false;
    })
  }
  get_details_add_entreprise_form() {
    this.loading_get_details_edit_entreprise_form = true;
    this.api.taf_post("entreprise/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table entreprise. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table entreprise a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_edit_entreprise_form = false;
    }, (error: any) => {
      this.loading_get_details_edit_entreprise_form = false;
    })
  }
  file_input_change(element: any, form_control_name: string) {
    this.form_files[form_control_name] = element.target.files
  }
  get_actual_localisation() {   // Récupération de géolocalisation(longitude,latitude) automatiquement
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        let longitude = position.coords.longitude;
        let latitude = position.coords.latitude;
        this.reactiveForm_edit_entreprise.patchValue({
          longitude: longitude,
          latitude: latitude
        });
        // this.sendLocationToBackend();
        // console.log("position:", position);

      });
    } else {
      console.error("Geolocation is not supported by this browser.");
    }
  }
}
