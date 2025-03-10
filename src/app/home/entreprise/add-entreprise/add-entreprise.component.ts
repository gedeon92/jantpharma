
import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../../service/api/api.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-add-entreprise',
  templateUrl: './add-entreprise.component.html',
  styleUrls: ['./add-entreprise.component.scss']
})
export class AddEntrepriseComponent {
  @Output()
  cb_add_entreprise = new EventEmitter()
  reactiveForm_add_entreprise !: FormGroup;
  submitted: boolean = false
  loading_add_entreprise: boolean = false
  form_details: any = {}
  loading_get_details_add_entreprise_form = false
  loading_add_pointage = false;
  form_files: any = {};
  constructor(private formBuilder: FormBuilder, public api: ApiService, public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    this.get_details_add_entreprise_form()
    this.init_form()
  }
  init_form() {
    this.reactiveForm_add_entreprise = this.formBuilder.group({
      nom: ["", Validators.required],
      longitude: [""],
      latitude: [""],
      logo_entreprise: [""],
      ninea: ["", Validators.required],
      adresse: ["", Validators.required],
      contact: ["", Validators.required],
      created_by: [this.api.current_entreprise.id_utilisateur_entreprise, Validators.required],
      email: [""],
      registre_commerce: [""],
      // nom_entreprise_donneur_ordre: [""],
      // logo_entreprise_donneur_ordre: [""],
      id_type_entreprise: [""],
    });
  }

  // acces facile au champs de votre formulaire
  get f(): any { return this.reactiveForm_add_entreprise.controls; }
  // validation du formulaire
  onSubmit_add_entreprise() {
    this.submitted = true;
    console.log(this.reactiveForm_add_entreprise.value)
    // stop here if form is invalid
    if (this.reactiveForm_add_entreprise.invalid) {
      return;
    }
    var entreprise = this.reactiveForm_add_entreprise.value
    console.log("entreprise", entreprise)
    console.log("form_files", this.form_files)
    this.add_entreprise(entreprise)
  }
  // vider le formulaire
  onReset_add_entreprise() {
    this.submitted = false;
    this.reactiveForm_add_entreprise.reset();
  }
  add_entreprise(entreprise: any) {
    this.loading_add_entreprise = true;
    this.api.taf_post_with_files("entreprise/add_with_files", entreprise, this.form_files, (reponse: any) => {
      this.loading_add_entreprise = false;
      if (reponse.status) {
        console.log("Opération effectuée avec succés sur la table entreprise. Réponse= ", reponse);
        this.onReset_add_entreprise()
        this.api.Swal_success('Opération éffectuée avec succés');
        this.activeModal.close({
          status : true
        })
      } else {
        console.log("L'opération sur la table entreprise a échoué. Réponse= ", reponse);
        // alert("L'opération a echoué");
        this.api.Swal_error("L'opération a echoué");
      }
    }, (error: any) => {
      this.loading_add_entreprise = false;
    })
  }

  get_details_add_entreprise_form() {
    this.loading_get_details_add_entreprise_form = true;
    this.api.taf_post("entreprise/get_form_details", {}, (reponse: any) => {
      if (reponse.status) {
        this.form_details = reponse.data
        console.log("Opération effectuée avec succés sur la table entreprise. Réponse= ", reponse);
      } else {
        console.log("L'opération sur la table entreprise a échoué. Réponse= ", reponse);
        alert("L'opération a echoué")
      }
      this.loading_get_details_add_entreprise_form = false;
    }, (error: any) => {
      this.loading_get_details_add_entreprise_form = false;
    })
  }

  get_actual_localisation() {   // Récupération de géolocalisation(longitude,latitude) automatiquement
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        let longitude = position.coords.longitude;
        let latitude = position.coords.latitude;
        this.reactiveForm_add_entreprise.patchValue({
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
  file_input_change(element: any, form_control_name: string) {
    this.form_files[form_control_name] = element.target.files
  }
}
